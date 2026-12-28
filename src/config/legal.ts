import type { LegalLocale } from './locales';

export type LegalDocType = 'privacy' | 'terms';

export const LEGAL_FILE_MAP: Record<
  LegalDocType,
  Record<LegalLocale, string>
> = {
  privacy: {
    en: 'PRIVACY_POLICY_APP.en.md',
    es: 'PRIVACY_POLICY_APP.es.md',
    fr: 'PRIVACY_POLICY_APP.fr.md',
    de: 'PRIVACY_POLICY_APP.de.md',
    pt: 'PRIVACY_POLICY_APP.pt.md',
    pl: 'PRIVACY_POLICY_APP.md',
    ro: 'PRIVACY_POLICY_APP.ro.md',
    nl: 'PRIVACY_POLICY_APP.nl.md',
    it: 'PRIVACY_POLICY_APP.it.md',
    ko: 'PRIVACY_POLICY_APP.ko.md',
  },
  terms: {
    en: 'TERMS_OF_SERVICE_APP.en.md',
    es: 'TERMS_OF_SERVICE_APP.es.md',
    fr: 'TERMS_OF_SERVICE_APP.fr.md',
    de: 'TERMS_OF_SERVICE_APP.de.md',
    pt: 'TERMS_OF_SERVICE_APP.pt.md',
    pl: 'TERMS_OF_SERVICE_APP.md',
    ro: 'TERMS_OF_SERVICE_APP.ro.md',
    nl: 'TERMS_OF_SERVICE_APP.nl.md',
    it: 'TERMS_OF_SERVICE_APP.it.md',
    ko: 'TERMS_OF_SERVICE_APP.ko.md',
  },
};

export function getLegalPath(docType: LegalDocType, locale: LegalLocale): string {
  return `/breakup-reset/legal/${docType}/${locale}/`;
}
