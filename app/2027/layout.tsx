import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './theme.css';

const lexend = localFont({
  src: '../../public/fonts/Lexend/Lexend-VariableFont_wght.ttf',
  variable: '--font-2027',
  weight: '100 900',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Sezon 2027 - Karwińska Olimpiada',
    template: '%s - Sezon 2027 | Karwińska Olimpiada',
  },
  description:
    'Oficjalna strona sezonu 2027 Karwińskiej Olimpiady. Przegląd konkurencji i interaktywne zasady gier.',
};

export default function Season2027Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`season-2027 ${lexend.variable} min-h-[calc(100vh-4rem)] antialiased selection:bg-zinc-900 selection:text-white`}
      style={{ fontFamily: 'var(--font-2027), sans-serif' }}
    >
      {children}
    </div>
  );
}
