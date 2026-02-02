
import './globals.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer/Footer';
import { Providers } from './providerx';
import { ReactNode } from 'react';



export const metadata = {
  title: 'Decor din Baloane - Descoperă Magia Baloanelor',
  description: 'Dorești să aduci un strop de farmec și culoare evenimentelor tale speciale? Cu decorul din baloane, poți crea momente de neuitat și pline de bucurie!',
  canonical: 'https://www.decordinbaloane.ro',
  openGraph: {
    url: 'https://www.decordinbaloane.ro',
    title: 'Decor din Baloane - Descoperă Magia Baloanelor',
    description: 'Dorești să aduci un strop de farmec și culoare evenimentelor tale speciale? Cu decorul din baloane, poți crea momente de neuitat și pline de bucurie!',
    images: [
      {
        url: 'https://www.decordinbaloane.ro/2.png',
        width: 800,
        height: 600,
        alt: 'Decor Din Baloane - Decor Din Baloane cu baloane colorate',
        type: 'image/png',
      },
      {
        url: 'https://www.decordinbaloane.ro/2.png',
        width: 900,
        height: 800,
        alt: 'Decor Din Baloane - Baloane pentru evenimente speciale',
        type: 'image/png',
      },
      {
        url: 'https://www.decordinbaloane.ro/2.png',
        width: 800,
        height: 600,
        alt: 'Decor Din Baloane - Aranjament festiv',
        type: 'image/png',
      },
      {
        url: 'https://www.decordinbaloane.ro/12.png',
        width: 800,
        height: 600,
        alt: 'Decor Din Baloane - Baloane pentru petreceri',
        type: 'image/png',
      },
    ],
    siteName: 'DecorDinBaloane',
  },
  twitter: {
    handle: '@decordinbaloane',
    site: '@decordinbaloane',
    cardType: 'summary_large_image',
  }
}

interface RootLayoutProps {
  children: ReactNode;
}
export default function RootLayout({ children }: RootLayoutProps) {
  return (
   
    <html lang="en">

      <body className="bg-site bg-cover h-full translate-z-0" >
 
        <Navbar />
        <Providers>{children}
          
        </Providers>

 <Footer />
      </body>
 
    </html>

  );
}
