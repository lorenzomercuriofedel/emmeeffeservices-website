import { SITE_TITLE } from '@/src/utils/seo';
import './company.css';
import CookieNotice from '@/src/components/legal/CookieNotice';
import { getLocale, getMessages, getTranslations } from 'next-intl/server';
import { NextIntlClientProvider } from 'next-intl';

const companyMetadata = {
  metadataBase: new URL('https://emmeeffeservices.it'),
  title: SITE_TITLE,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/icon.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: { url: '/apple-icon.png', sizes: '180x180' },
  },
  description: 'Analisi di dati meteo-climatici, ambientali, catastali e storici. Analisi fondiarie, mappe e report.',
  alternates: { canonical: '/' },
  openGraph: {
    title: SITE_TITLE,
    description: 'Conoscenza del territorio e competenze immobiliari ed informatiche. Analisi dati e analisi fondiarie dal cuore del Trentino.',
    siteName: 'Emme-Effe Services',
    type: 'website', locale: 'it_IT', url: '/',
  },
};

export const viewport = { themeColor: '#224f8b' };

export async function generateMetadata() {
  const locale = await getLocale();
  const t = await getTranslations('company');
  const languages = { it: '/', en: '/?lang=en', de: '/?lang=de', 'x-default': '/' };
  return { ...companyMetadata, description: t('intro'), alternates: { canonical: languages[locale], languages },
    openGraph: { ...companyMetadata.openGraph, description: t('intro'), locale: { it: 'it_IT', en: 'en_US', de: 'de_DE' }[locale], url: languages[locale] } };
}

export default async function CompanyLayout({ children }) {
  const locale = await getLocale();
  const messages = await getMessages();
  return <html lang={locale}><body><NextIntlClientProvider locale={locale} messages={messages}>{children}</NextIntlClientProvider><CookieNotice locale={locale} /></body></html>;
}
