import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SByF - Saints Bebidas y Fermentados',
  description: 'Desarrollo integral de productos especializados en bebidas y proyectos de fermentación',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}