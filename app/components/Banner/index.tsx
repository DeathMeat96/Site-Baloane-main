'use client';

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import Socials from '../Navbar/socials';


const Banner: React.FC = () => {
  return (
    
    <div id="home-section" className="lg:pt-32 2xl:pt-32 xl:pt-32 h-[1200px] xl:h-[1100px] lg:h-[900px] sm:h-[400px] px-64 xs:px-12 xs:pt-32 xs:h-[800px] md:pt-16 2xl:pr-32">
     
      <div className="md:flex md:pt-32 md:justify-between grid grid-cols-8 lg:grid-cols-12 space-x-1 xs:flex xs:flex-col md:flex-row lg:flex-row">
        <div className="col-span-6 flex flex-col justify-center xs:w-[300px] xs:mx-auto md:w-[200px] lg:w-[700px]">
          
          <h1 className="text-center xs:text-base text-4xl lg:text-4xl font-semibold mb-5 text-black lg:text-left">
            Descopera Magia <br /> decorului din baloane
          </h1>
          <p className="text-center text-grey lg:text-lg font-normal xs:text-sm mb-10 lg:text-left">
            Dorești să aduci un strop de farmec și culoare evenimentelor tale speciale? <br />
            Cu decorul din baloane, poți crea momente de neuitat și pline de bucurie!
          </p>
          <div className="md:flex align-middle justify-center lg:justify-start">
            
            <Link href="#contact-section">
              <button className="text-lg xs:text-sm xs:py-3 w-full xl:w-[400px] lg:w-[300px] md:text-sm md:w-[200px] font-medium rounded-full text-white py-5 px-6 bg-pink lg:px-10 mr-6">
                Contacteaza-ne
              </button>
            </Link>
          </div>
          <div className='pt-8 mx-auto lg:hidden'>
          <Socials/>
          </div>
        </div>
      
        <div className="col-span-8 lg:col-span-6 flex justify-center relative xs:pt-8 sm:hidden md:max-w-[400px] lg:max-w-[600px] xl:max-w-full">
          <Image src="/images/Banner/banner-image.png" alt="nothing" width={1000} height={805} />
        </div>
       </div>
      </div>
    

    
  );
}

export default Banner;
