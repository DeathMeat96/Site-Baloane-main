"use client"
import Image from 'next/image';
import Socials from "../Navbar/socials";
import { LocationSelected } from "@mynaui/icons-react";
;


const Cook = () => {

    return (
        <div className='relative' >
            <div className="mx-auto max-w-7xl  lg:pt-[100px] xl:pt-[500px] sm:pt-32 px-0 gap-x-12  xl:h-[1200px] xs:pt-48 ">

                <div className='absolute right-0  xs:hidden lg:block bg-opacity-0 lg:max-w-[400px] lg:right-0 lg:top-[1000px]' >
                    <Image src={'/images/Cook/burger.png'} alt="burger-image" width={512} height={512} />
                </div>

                <div className='grid grid-cols-1 lg:grid-cols-12 my-[0px] space-x-5 '>

                    <div  className='col-span-6 flex  justify-start  pr-0 sm:hidden md:hidden xs:hidden lg:flex'>
                        <Image src="/images/Cook/cook.png" alt="nothing" width={636} height={808} />
                    </div>


                    <div  className='col-span-6 flex flex-col justify-center'>
                      
                            <h2 id="contact-section" className='text-pink text-lg font-normal mb-3 ls-51 uppercase text-start xs:text-center'>Despre Noi</h2>
               
                            <h3 className="text-3xl lg:text-5xl font-semibold text-black text-start xs:text-center">
                                Decor din baloane
                            </h3>
                            <p className='text-grey md:text-lg font-normal mb-10 text-start mt-2 mx-4'>Bună, sunt Ioana si din pasiune pentru proporții frumoase și estetică, am început cu aranjamente din baloane , iar în timp, impreuna cu echipa mea, pentru ca ne plac detaliile fine, am adăugat și papetărie personalizată, precum și mici aranjamente florale – detalii care fac ca decorul să fie armonios și unic. ✨ </p>
                            <p className='text-grey md:text-lg font-normal mb-10 text-start mt-1 mx-4'>
                            📞 Ne poți contacta cu încredere, iar împreună vom construi decorul perfect pentru evenimentul tău care stim cat este de important pentru tine.</p>
                            <p className='text-grey md:text-lg font-normal mb-10 text-start mt-1 mx-4'>
                            Un portofoliu stufos de poze gasiti si pe paginile noastre de socializare, instagram si facebook, unde va invitam sa ne urmariti pentru a fi la curent cu toate noutatile🎈</p>

                        
                    </div>

                </div>

            </div>
              <div  id="about-us-section" className="relative xl:pb[400px] ">
            <div className="mx-auto max-w-[700px] bg-pink br-50 lg:max-w-[1440px]  rounded-lg ">    
                <div className="flex flex-row gap-y-10 gap-x-6 xl:gap-x-[00px] pb-[100px] pt-[100px]">
                    <div className="flex flex-col mx-auto text-lg"> 
                    <h2 className=' text-black text-xl font-normal mb-3 tracking-widest uppercase ls-51'>Contact</h2>
                 
                    <Socials/>
                       <div className='flex flex-row pl-1 gap-x-4 mb-0 pt-8 text-black'>
                    <svg width="32" height="32" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
  <path d='M6.835 16.33a.75.75 0 0 1 .336 1.005L5.714 20.25h12.573l-1.458-2.915a.75.75 0 1 1 1.342-.67l2 4a.75.75 0 0 1-.671 1.085h-15a.75.75 0 0 1-.67-1.085l2-4a.75.75 0 0 1 1.005-.336M10.75 9a1.25 1.25 0 1 1 2.5 0 1.25 1.25 0 0 1-2.5 0'/><path d='M12 2.25a6.65 6.65 0 0 0-4.675 1.913c-1.12 1.107-1.71 2.35-1.866 3.647-.154 1.283.123 2.564.642 3.756 1.032 2.368 3.076 4.513 5.028 5.905a1.5 1.5 0 0 0 1.742 0c1.953-1.392 3.996-3.537 5.028-5.905.52-1.192.796-2.473.642-3.756-.156-1.296-.745-2.54-1.866-3.647A6.66 6.66 0 0 0 12 2.25m0 4a2.75 2.75 0 1 1 0 5.5 2.75 2.75 0 0 1 0-5.5'/>
</svg><p>Bucuresti</p>
                    
                    </div>
                    </div>
                </div>
                
            </div>
        </div>
        </div >
    )
}

export default Cook;
