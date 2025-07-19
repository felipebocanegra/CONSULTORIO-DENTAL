// src/app/layout.tsx
import './globals.css';
import { Inter } from 'next/font/google';
import { PatientProvider } from '@/contexts/PatientContext';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <PatientProvider>
          {children}
        </PatientProvider>
      </body>
    </html>
  );
}
