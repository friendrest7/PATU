import '../styles/globals.css';

export const metadata = {
  title: 'PATU Eco Innovation',
  description: 'Sustainable development platform for communities, partners, and volunteers.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
