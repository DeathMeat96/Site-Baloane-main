"use client"
import Banner from './components/Banner/index';
import Features from './components/Work/index';
import Cook from './components/Cook/index';
import Gallery from './components/Gallery/index';
import Footer from './components/Footer/Footer';

import Carousel from './components/Carousel';
import { FloatingWhatsApp } from 'react-floating-whatsapp';



export default function Home() {
  return (

    <main  >
      <Banner/>
      <Features />
      <Gallery />
      <Carousel/>
      <Cook />
      <div> <FloatingWhatsApp
        phoneNumber="+40736686875"
        accountName="Decor Din Baloane"
        allowEsc
        chatMessage="Buna! Cu ce te putem ajuta ?"
        avatar="/images/Logo/logo.png"
        notification
        notificationSound
      /></div>
      
    </main>

  )
}
