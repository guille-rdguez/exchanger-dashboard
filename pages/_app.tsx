import type { AppProps } from 'next/app';
// I'm importing the font directly from the Google module built into Next.js
import { Rokkitt } from 'next/font/google';

// FIX: I changed the extension to .scss because my project uses Sass
import '@/styles/globals.scss'; 

// I need to configure the font object here.
// loading specific weights to keep it optimized but flexible.
const rokkitt = Rokkitt({ 
  subsets: ['latin'],
  weight: ['300', '400', '700', '800'] 
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    // I'm applying the font class to the main tag so every page inherits it automatically
    <main className={rokkitt.className}>
      <Component {...pageProps} />
    </main>
  );
}