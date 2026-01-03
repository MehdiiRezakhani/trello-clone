import type { Metadata } from 'next';
import { BoardProvider } from '@/context/BoardContext';
import '@/styles/globals.scss';

export const metadata: Metadata = {
  title: 'Trello Clone',
  description: 'A simple Trello clone built with Next.js',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <BoardProvider>{children}</BoardProvider>
      </body>
    </html>
  );
}
