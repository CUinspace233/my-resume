import { GeistSans } from 'geist/font/sans';
import Link from 'next/link';

export default function NotFound() {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>
        <main className="flex min-h-screen flex-col items-center justify-center gap-4 font-[family-name:var(--font-geist-sans)]">
          <h1 className="text-2xl font-semibold">404 — Page not found</h1>
          <Link href="/" className="text-sm underline underline-offset-4">
            Back to home
          </Link>
        </main>
      </body>
    </html>
  );
}
