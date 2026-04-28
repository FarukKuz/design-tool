import './globals.css';

export const metadata = {
  title: 'Design Token Manager – Configure & Export design.md',
  description: 'A visual tool for configuring design system tokens and exporting them as a structured design.md specification file.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
