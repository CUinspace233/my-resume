import './globals.css';

// `<html>`/`<body>` live in `app/[locale]/layout.tsx` so `lang` matches the page locale.
// This root layout only exists because `app/page.tsx` and `app/not-found.tsx` need one.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
