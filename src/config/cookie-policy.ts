import { isSiteLocale, type LegalLocale, type Locale } from './locales';

// Cookie policy text, one entry per language. The English entry is the reference: change all six together.
export interface CookiePolicy {
  title: string;
  description: string;
  html: string;
}

/** Languages without their own cookie policy page get the English one. */
export const getCookiePolicyPath = (locale: LegalLocale) =>
  locale === 'en' || !isSiteLocale(locale) ? '/cookies/' : `/cookies/${locale}/`;

const email = '<a href="mailto:athomelabs.studio@gmail.com">athomelabs.studio@gmail.com</a>';
const who = 'CommunicateIT Agnieszka Twardosz, os. Piastów 5/41, 31-623 Kraków';
const settings = (label: string) =>
  `<button type="button" class="cookie-settings-link" data-cc="show-preferencesModal">${label}</button>`;

export const cookiePolicy: Record<Locale, CookiePolicy> = {
  en: {
    title: 'Cookie policy',
    description: 'What athomelabs.eu stores in your browser, and why.',
    html: `
<p>Last updated: 27 December 2026</p>
<p>This page covers the website athomelabs.eu, including the Breakup Reset and By Heart pages. Our apps have their own privacy policies. The controller is ${who}, Poland, NIP 9512512357. Contact: ${email}.</p>
<h2>Your choice</h2>
<p>Analytics and advertising tools are off until you accept them. You can change your mind at any time: ${settings('Cookie settings')}. Withdrawing consent does not affect what happened before.</p>
<h2>Necessary</h2>
<p><code>cc_cookie</code> remembers your choice, the date you made it and a random ID, for about six months. If you reject analytics, PostHog also notes that refusal in your browser storage (<code>__ph_opt_in_out_*</code>), so it keeps respecting it.</p>
<p>The By Heart sign-up form uses Cloudflare Turnstile to block bots. It loads only when you select the form, and reads technical data from your browser for that check.</p>
<h2>Without your consent: counting visits</h2>
<p>PostHog (servers in the EU) counts page views, clicks and page loading speed without cookies. To tell visitors apart it computes a scrambled code on its servers from technical data such as your IP address and browser. We rely on our legitimate interest in knowing how the site is used (Article 6(1)(f) GDPR). PostHog keeps visit data for one year and visit recordings for one month.</p>
<h2>With your consent: analytics</h2>
<ul>
<li>PostHog: cookies and browser storage whose names start with <code>ph_</code>, to recognise repeat visits and record them.</li>
<li>Google Tag Manager, and the Google analytics tools loaded through it: cookies such as <code>_ga</code>.</li>
</ul>
<h2>With your consent: advertising</h2>
<ul>
<li>Meta Pixel (Meta Platforms Ireland): cookies such as <code>_fbp</code>.</li>
<li>TikTok Pixel (TikTok Technology Limited): cookies such as <code>_ttp</code>.</li>
<li>Google advertising tools loaded through Google Tag Manager: cookies such as <code>_gcl_au</code>.</li>
</ul>
<p>The legal basis for analytics and advertising cookies is your consent (Article 6(1)(a) GDPR).</p>
<h2>Transfers and your rights</h2>
<p>Google, Meta, TikTok and Cloudflare may process data outside the European Economic Area under the safeguards described in their own privacy policies. You can ask us for access to your data, correction, deletion or restriction, and you can object to processing based on legitimate interest. You can also complain to the President of the Personal Data Protection Office (UODO) in Poland.</p>`,
  },
  pl: {
    title: 'Polityka cookie',
    description: 'Co athomelabs.eu zapisuje w Twojej przeglądarce i po co.',
    html: `
<p>Ostatnia aktualizacja: 27 grudnia 2026 r.</p>
<p>Ta strona dotyczy witryny athomelabs.eu, w tym stron Breakup Reset i By Heart. Nasze aplikacje mają własne polityki prywatności. Administratorem jest ${who}, NIP 9512512357. Kontakt: ${email}.</p>
<h2>Twój wybór</h2>
<p>Narzędzia analityczne i reklamowe są wyłączone, dopóki ich nie zaakceptujesz. Możesz w każdej chwili zmienić zdanie: ${settings('Ustawienia cookie')}. Wycofanie zgody nie wpływa na to, co działo się wcześniej.</p>
<h2>Niezbędne</h2>
<p><code>cc_cookie</code> przez około sześć miesięcy zapamiętuje Twój wybór, datę jego dokonania i losowy identyfikator. Jeśli odrzucisz analitykę, PostHog zapisuje tę odmowę w pamięci przeglądarki (<code>__ph_opt_in_out_*</code>), aby nadal ją respektować.</p>
<p>Formularz zapisu By Heart korzysta z Cloudflare Turnstile, aby blokować boty. Wczytuje się dopiero, gdy wybierzesz formularz, i na potrzeby tego sprawdzenia odczytuje dane techniczne z Twojej przeglądarki.</p>
<h2>Bez Twojej zgody: liczenie odwiedzin</h2>
<p>PostHog (serwery w UE) liczy odsłony stron, kliknięcia i szybkość ładowania bez plików cookie. Aby odróżnić odwiedzających, wylicza na swoich serwerach zaszyfrowany kod z danych technicznych, takich jak adres IP i przeglądarka. Opieramy się na naszym prawnie uzasadnionym interesie, jakim jest wiedza o tym, jak używana jest strona (art. 6 ust. 1 lit. f RODO). PostHog przechowuje dane o wizytach przez rok, a nagrania wizyt przez miesiąc.</p>
<h2>Za Twoją zgodą: analityka</h2>
<ul>
<li>PostHog: pliki cookie i dane w pamięci przeglądarki o nazwach zaczynających się od <code>ph_</code>, aby rozpoznawać kolejne wizyty i je nagrywać.</li>
<li>Google Tag Manager i wczytywane przez niego narzędzia analityczne Google: pliki cookie takie jak <code>_ga</code>.</li>
</ul>
<h2>Za Twoją zgodą: reklama</h2>
<ul>
<li>Meta Pixel (Meta Platforms Ireland): pliki cookie takie jak <code>_fbp</code>.</li>
<li>TikTok Pixel (TikTok Technology Limited): pliki cookie takie jak <code>_ttp</code>.</li>
<li>Narzędzia reklamowe Google wczytywane przez Google Tag Manager: pliki cookie takie jak <code>_gcl_au</code>.</li>
</ul>
<p>Podstawą prawną analitycznych i reklamowych plików cookie jest Twoja zgoda (art. 6 ust. 1 lit. a RODO).</p>
<h2>Przekazywanie danych i Twoje prawa</h2>
<p>Google, Meta, TikTok i Cloudflare mogą przetwarzać dane poza Europejskim Obszarem Gospodarczym z zabezpieczeniami opisanymi w ich politykach prywatności. Możesz żądać od nas dostępu do danych, ich sprostowania, usunięcia lub ograniczenia przetwarzania oraz sprzeciwić się przetwarzaniu opartemu na prawnie uzasadnionym interesie. Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (UODO).</p>`,
  },
  de: {
    title: 'Cookie-Richtlinie',
    description: 'Was athomelabs.eu in deinem Browser speichert und warum.',
    html: `
<p>Letzte Aktualisierung: 27. Dezember 2026</p>
<p>Diese Seite gilt für die Website athomelabs.eu einschließlich der Seiten von Breakup Reset und By Heart. Unsere Apps haben eigene Datenschutzerklärungen. Verantwortlich ist ${who}, Polen, NIP 9512512357. Kontakt: ${email}.</p>
<h2>Deine Wahl</h2>
<p>Analyse- und Werbewerkzeuge sind ausgeschaltet, bis du zustimmst. Du kannst deine Meinung jederzeit ändern: ${settings('Cookie-Einstellungen')}. Ein Widerruf berührt nicht, was vorher geschehen ist.</p>
<h2>Notwendig</h2>
<p><code>cc_cookie</code> speichert etwa sechs Monate lang deine Auswahl, das Datum und eine zufällige ID. Wenn du die Analyse ablehnst, vermerkt PostHog diese Ablehnung zusätzlich im Speicher deines Browsers (<code>__ph_opt_in_out_*</code>), um sie weiter zu beachten.</p>
<p>Das Anmeldeformular von By Heart nutzt Cloudflare Turnstile, um Bots abzuwehren. Es wird erst geladen, wenn du das Formular auswählst, und liest für diese Prüfung technische Daten aus deinem Browser.</p>
<h2>Ohne deine Einwilligung: Besuche zählen</h2>
<p>PostHog (Server in der EU) erfasst Seitenaufrufe, Klicks und Ladezeiten ohne Cookies. Um Besucher zu unterscheiden, berechnet es auf seinen Servern aus technischen Daten wie IP-Adresse und Browser einen verschlüsselten Code. Wir stützen uns auf unser berechtigtes Interesse zu wissen, wie die Website genutzt wird (Art. 6 Abs. 1 lit. f DSGVO). PostHog speichert Besuchsdaten ein Jahr und Aufzeichnungen von Besuchen einen Monat lang.</p>
<h2>Mit deiner Einwilligung: Analyse</h2>
<ul>
<li>PostHog: Cookies und Browserspeicher mit Namen, die mit <code>ph_</code> beginnen, um wiederkehrende Besuche zu erkennen und aufzuzeichnen.</li>
<li>Google Tag Manager und die darüber geladenen Analysewerkzeuge von Google: Cookies wie <code>_ga</code>.</li>
</ul>
<h2>Mit deiner Einwilligung: Werbung</h2>
<ul>
<li>Meta Pixel (Meta Platforms Ireland): Cookies wie <code>_fbp</code>.</li>
<li>TikTok Pixel (TikTok Technology Limited): Cookies wie <code>_ttp</code>.</li>
<li>Über den Google Tag Manager geladene Werbewerkzeuge von Google: Cookies wie <code>_gcl_au</code>.</li>
</ul>
<p>Rechtsgrundlage für Analyse- und Werbe-Cookies ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).</p>
<h2>Übermittlungen und deine Rechte</h2>
<p>Google, Meta, TikTok und Cloudflare können Daten außerhalb des Europäischen Wirtschaftsraums verarbeiten, mit den Garantien, die in ihren Datenschutzerklärungen beschrieben sind. Du kannst von uns Auskunft, Berichtigung, Löschung oder Einschränkung verlangen und der Verarbeitung auf Grundlage berechtigter Interessen widersprechen. Du kannst dich auch beim Präsidenten des polnischen Datenschutzamtes (UODO) beschweren.</p>`,
  },
  es: {
    title: 'Política de cookies',
    description: 'Qué guarda athomelabs.eu en tu navegador y por qué.',
    html: `
<p>Última actualización: 27 de diciembre de 2026</p>
<p>Esta página se aplica al sitio web athomelabs.eu, incluidas las páginas de Breakup Reset y By Heart. Nuestras aplicaciones tienen sus propias políticas de privacidad. El responsable es ${who}, Polonia, NIP 9512512357. Contacto: ${email}.</p>
<h2>Tu elección</h2>
<p>Las herramientas de analítica y publicidad están desactivadas hasta que las aceptes. Puedes cambiar de opinión en cualquier momento: ${settings('Ajustes de cookies')}. Retirar el consentimiento no afecta a lo ocurrido antes.</p>
<h2>Necesarias</h2>
<p><code>cc_cookie</code> recuerda durante unos seis meses tu elección, la fecha y un identificador aleatorio. Si rechazas la analítica, PostHog también anota ese rechazo en el almacenamiento del navegador (<code>__ph_opt_in_out_*</code>) para seguir respetándolo.</p>
<p>El formulario de registro de By Heart usa Cloudflare Turnstile para bloquear bots. Solo se carga cuando seleccionas el formulario y lee datos técnicos de tu navegador para esa comprobación.</p>
<h2>Sin tu consentimiento: contar visitas</h2>
<p>PostHog (servidores en la UE) registra las páginas vistas, los clics y la velocidad de carga sin cookies. Para distinguir a los visitantes, calcula en sus servidores un código cifrado a partir de datos técnicos como tu dirección IP y tu navegador. Nos basamos en nuestro interés legítimo en saber cómo se usa el sitio (artículo 6.1.f del RGPD). PostHog conserva los datos de las visitas durante un año y las grabaciones durante un mes.</p>
<h2>Con tu consentimiento: analítica</h2>
<ul>
<li>PostHog: cookies y datos en el navegador cuyos nombres empiezan por <code>ph_</code>, para reconocer visitas repetidas y grabarlas.</li>
<li>Google Tag Manager y las herramientas de analítica de Google cargadas a través de él: cookies como <code>_ga</code>.</li>
</ul>
<h2>Con tu consentimiento: publicidad</h2>
<ul>
<li>Meta Pixel (Meta Platforms Ireland): cookies como <code>_fbp</code>.</li>
<li>TikTok Pixel (TikTok Technology Limited): cookies como <code>_ttp</code>.</li>
<li>Herramientas publicitarias de Google cargadas a través de Google Tag Manager: cookies como <code>_gcl_au</code>.</li>
</ul>
<p>La base jurídica de las cookies de analítica y publicidad es tu consentimiento (artículo 6.1.a del RGPD).</p>
<h2>Transferencias y tus derechos</h2>
<p>Google, Meta, TikTok y Cloudflare pueden tratar datos fuera del Espacio Económico Europeo con las garantías descritas en sus políticas de privacidad. Puedes pedirnos el acceso, la rectificación, la supresión o la limitación de tus datos, y oponerte al tratamiento basado en el interés legítimo. También puedes reclamar ante el Presidente de la Oficina de Protección de Datos de Polonia (UODO).</p>`,
  },
  fr: {
    title: 'Politique de cookies',
    description: 'Ce que athomelabs.eu enregistre dans votre navigateur, et pourquoi.',
    html: `
<p>Dernière mise à jour : 27 décembre 2026</p>
<p>Cette page concerne le site athomelabs.eu, y compris les pages Breakup Reset et By Heart. Nos applications ont leurs propres politiques de confidentialité. Le responsable du traitement est ${who}, Pologne, NIP 9512512357. Contact : ${email}.</p>
<h2>Votre choix</h2>
<p>Les outils de mesure d’audience et de publicité sont désactivés tant que vous ne les acceptez pas. Vous pouvez changer d’avis à tout moment : ${settings('Paramètres des cookies')}. Le retrait du consentement ne remet pas en cause ce qui a eu lieu avant.</p>
<h2>Nécessaires</h2>
<p><code>cc_cookie</code> mémorise pendant environ six mois votre choix, sa date et un identifiant aléatoire. Si vous refusez la mesure d’audience, PostHog note aussi ce refus dans le stockage de votre navigateur (<code>__ph_opt_in_out_*</code>) pour continuer à le respecter.</p>
<p>Le formulaire d’inscription de By Heart utilise Cloudflare Turnstile pour bloquer les robots. Il ne se charge que lorsque vous sélectionnez le formulaire et lit des données techniques de votre navigateur pour cette vérification.</p>
<h2>Sans votre consentement : compter les visites</h2>
<p>PostHog (serveurs dans l’UE) compte les pages vues, les clics et la vitesse de chargement sans cookies. Pour distinguer les visiteurs, il calcule sur ses serveurs un code chiffré à partir de données techniques comme votre adresse IP et votre navigateur. Nous nous fondons sur notre intérêt légitime à savoir comment le site est utilisé (article 6, paragraphe 1, point f, du RGPD). PostHog conserve les données de visite pendant un an et les enregistrements de visite pendant un mois.</p>
<h2>Avec votre consentement : mesure d’audience</h2>
<ul>
<li>PostHog : cookies et données du navigateur dont le nom commence par <code>ph_</code>, pour reconnaître les visites répétées et les enregistrer.</li>
<li>Google Tag Manager et les outils de mesure de Google chargés par son intermédiaire : cookies tels que <code>_ga</code>.</li>
</ul>
<h2>Avec votre consentement : publicité</h2>
<ul>
<li>Meta Pixel (Meta Platforms Ireland) : cookies tels que <code>_fbp</code>.</li>
<li>TikTok Pixel (TikTok Technology Limited) : cookies tels que <code>_ttp</code>.</li>
<li>Outils publicitaires de Google chargés par Google Tag Manager : cookies tels que <code>_gcl_au</code>.</li>
</ul>
<p>La base légale des cookies de mesure d’audience et de publicité est votre consentement (article 6, paragraphe 1, point a, du RGPD).</p>
<h2>Transferts et vos droits</h2>
<p>Google, Meta, TikTok et Cloudflare peuvent traiter des données hors de l’Espace économique européen avec les garanties décrites dans leurs politiques de confidentialité. Vous pouvez nous demander l’accès à vos données, leur rectification, leur effacement ou la limitation du traitement, et vous opposer au traitement fondé sur l’intérêt légitime. Vous pouvez aussi saisir le président de l’Office polonais de protection des données (UODO).</p>`,
  },
  pt: {
    title: 'Política de cookies',
    description: 'O que o athomelabs.eu guarda no teu navegador e porquê.',
    html: `
<p>Última atualização: 27 de dezembro de 2026</p>
<p>Esta página aplica-se ao site athomelabs.eu, incluindo as páginas Breakup Reset e By Heart. As nossas aplicações têm as suas próprias políticas de privacidade. O responsável pelo tratamento é ${who}, Polónia, NIP 9512512357. Contacto: ${email}.</p>
<h2>A tua escolha</h2>
<p>As ferramentas de análise e publicidade estão desligadas até as aceitares. Podes mudar de ideias a qualquer momento: ${settings('Definições de cookies')}. Retirar o consentimento não afeta o que aconteceu antes.</p>
<h2>Necessários</h2>
<p>O <code>cc_cookie</code> guarda durante cerca de seis meses a tua escolha, a data e um identificador aleatório. Se rejeitares a análise, o PostHog também regista essa recusa no armazenamento do navegador (<code>__ph_opt_in_out_*</code>) para continuar a respeitá-la.</p>
<p>O formulário de inscrição do By Heart usa o Cloudflare Turnstile para bloquear bots. Só é carregado quando selecionas o formulário e lê dados técnicos do teu navegador para essa verificação.</p>
<h2>Sem o teu consentimento: contar visitas</h2>
<p>O PostHog (servidores na UE) regista visualizações de páginas, cliques e velocidade de carregamento sem cookies. Para distinguir os visitantes, calcula nos seus servidores um código cifrado a partir de dados técnicos como o teu endereço IP e o navegador. Baseamo-nos no nosso interesse legítimo em saber como o site é usado (artigo 6.º, n.º 1, alínea f), do RGPD). O PostHog guarda os dados das visitas durante um ano e as gravações durante um mês.</p>
<h2>Com o teu consentimento: análise</h2>
<ul>
<li>PostHog: cookies e dados no navegador cujos nomes começam por <code>ph_</code>, para reconhecer visitas repetidas e gravá-las.</li>
<li>Google Tag Manager e as ferramentas de análise da Google carregadas através dele: cookies como <code>_ga</code>.</li>
</ul>
<h2>Com o teu consentimento: publicidade</h2>
<ul>
<li>Meta Pixel (Meta Platforms Ireland): cookies como <code>_fbp</code>.</li>
<li>TikTok Pixel (TikTok Technology Limited): cookies como <code>_ttp</code>.</li>
<li>Ferramentas de publicidade da Google carregadas através do Google Tag Manager: cookies como <code>_gcl_au</code>.</li>
</ul>
<p>O fundamento jurídico dos cookies de análise e publicidade é o teu consentimento (artigo 6.º, n.º 1, alínea a), do RGPD).</p>
<h2>Transferências e os teus direitos</h2>
<p>A Google, a Meta, o TikTok e a Cloudflare podem tratar dados fora do Espaço Económico Europeu com as garantias descritas nas suas políticas de privacidade. Podes pedir-nos o acesso, a retificação, o apagamento ou a limitação dos teus dados, e opor-te ao tratamento baseado no interesse legítimo. Também podes reclamar junto do Presidente do organismo polaco de proteção de dados (UODO).</p>`,
  },
};
