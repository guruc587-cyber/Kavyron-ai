import './globals.css';

export const metadata = {
  title: 'Kavyron AI — Smart AI Automation & SaaS',
  description: 'AI-powered automated customer service and business growth platform by Kavyron AI.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
