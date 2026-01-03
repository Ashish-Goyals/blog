"use client";
import { usePathname } from 'next/navigation';
import Header from './Header';
import Footer from './Footer';

export default function Shell({ children }) {
  const pathname = usePathname() || '';
  const hideShell = pathname.startsWith('/admin');

  return (
    <>
      {!hideShell && <Header />}

      <main className="min-h-screen">
        {children}
      </main>

      {!hideShell && <Footer />}
    </>
  );
}
