import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SByF - Saints Bebidas y Fermentados',
  description: 'Desarrollo integral de productos especializados en bebidas y proyectos de fermentación',
  manifest: '/manifest.json',
  themeColor: '#1e40af',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180' },
    ],
    other: [
      {
        rel: 'android-chrome-192x192',
        url: '/android-chrome-192x192.png',
      },
      {
        rel: 'android-chrome-512x512',
        url: '/android-chrome-512x512.png',
      },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'SByF',
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    title: 'SByF - Saints Bebidas y Fermentados',
    description: 'Desarrollo integral de productos especializados en bebidas y proyectos de fermentación',
    type: 'website',
    locale: 'es_MX',
    url: 'https://sbyf.com',
    siteName: 'SByF',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SByF - Saints Bebidas y Fermentados',
    description: 'Desarrollo integral de productos especializados en bebidas y proyectos de fermentación',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}