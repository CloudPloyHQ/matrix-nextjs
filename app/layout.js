import './globals.css';

export const metadata = {
  title: 'cloudploy-matrix-nextjs',
  description: 'CloudPloy AWS deploy-matrix reference app',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
