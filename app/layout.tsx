import type { Metadata } from 'next';
import '@fontsource/cairo/400.css';
import '@fontsource/cairo/600.css';
import '@fontsource/cairo/700.css';
import '@fontsource/cairo/800.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/800.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dagen Elkhair | داجن الخير',
  description: 'Official contact landing page for Dagen Elkhair poultry.',
  openGraph: {
    title: 'Dagen Elkhair | داجن الخير',
    description: 'Contact Dagen Elkhair through WhatsApp or email.',
    images: ['/logo.jpg']
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
