// Cloudflare Turnstile for the By Heart sign-up form. Nothing is loaded from Cloudflare until `prepare` or `token` runs.

interface TurnstileApi {
  render(container: HTMLElement, options: Record<string, unknown>): string | undefined;
  reset(widgetId: string): void;
}

const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=byhTurnstileReady';
const LOAD_TIMEOUT_MS = 15000;
const TOKEN_TIMEOUT_MS = 20000;
/** Cloudflare accepts a token for five minutes. Stop a little earlier. */
const TOKEN_LIFE_MS = 280000;

let api: Promise<TurnstileApi> | null = null;

/** One script for all forms on the page. A failed load can be tried again. */
function loadApi(): Promise<TurnstileApi> {
  api ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement('script');
    const fail = () => {
      clearTimeout(timer);
      script.remove();
      api = null;
      reject(new Error('Turnstile did not load'));
    };
    const timer = setTimeout(fail, LOAD_TIMEOUT_MS);
    (window as any).byhTurnstileReady = () => {
      clearTimeout(timer);
      resolve((window as any).turnstile);
    };
    script.src = SCRIPT_URL;
    script.async = true;
    script.onerror = fail;
    document.head.append(script);
  });
  return api;
}

export function createTurnstile(container: HTMLElement, siteKey: string) {
  let turnstile: TurnstileApi | null = null;
  let widgetId: string | null = null;
  let rendering: Promise<void> | null = null;
  let current: { value: string; at: number } | null = null;
  /** The widget has stopped (error, expired or unanswered) and needs a reset to give a token. */
  let stopped = false;
  let waiting: { resolve: (token: string) => void; reject: (error: Error) => void; timer?: ReturnType<typeof setTimeout> } | null = null;

  const fail = () => {
    current = null;
    stopped = true;
    if (!waiting) return;
    clearTimeout(waiting.timer);
    waiting.reject(new Error('Turnstile gave no token'));
    waiting = null;
  };

  const reset = () => {
    current = null;
    if (!turnstile || widgetId === null) return;
    stopped = false;
    container.classList.remove('is-open');
    turnstile.reset(widgetId);
  };

  const render = () => {
    rendering ??= loadApi()
      .then((loaded) => {
        turnstile = loaded;
        const id = loaded.render(container, {
          sitekey: siteKey,
          appearance: 'interaction-only',
          size: 'flexible',
          language: 'en',
          'response-field': false,
          retry: 'never',
          // An idle page does not keep asking Cloudflare for tokens. `token` gets a new one when needed.
          'refresh-expired': 'never',
          'refresh-timeout': 'never',
          callback: (value: string) => {
            stopped = false;
            if (waiting) {
              clearTimeout(waiting.timer);
              waiting.resolve(value);
              waiting = null;
            } else {
              current = { value, at: Date.now() };
            }
          },
          'error-callback': fail,
          'expired-callback': fail,
          'timeout-callback': fail,
          'unsupported-callback': fail,
          'before-interactive-callback': () => {
            container.classList.add('is-open');
            // The visitor sets the pace now. Cloudflare's own time limit still applies.
            clearTimeout(waiting?.timer);
          },
        });
        if (id === undefined) throw new Error('Turnstile did not render');
        widgetId = id;
      })
      .catch((error) => {
        rendering = null;
        throw error;
      });
    return rendering;
  };

  return {
    /** Starts early, so the token is usually there by the time the form is sent. */
    prepare: () => {
      render().catch(() => {});
    },
    /** An unused token, waiting for one if needed. Rejects when there is none to be had. */
    async token(): Promise<string> {
      await render();
      if (current && Date.now() - current.at < TOKEN_LIFE_MS) {
        const { value } = current;
        current = null;
        return value;
      }
      if (current || stopped) reset();
      return new Promise<string>((resolve, reject) => {
        waiting = { resolve, reject };
        // Not while a question is already on screen.
        if (!container.classList.contains('is-open')) waiting.timer = setTimeout(fail, TOKEN_TIMEOUT_MS);
      });
    },
    reset,
  };
}
