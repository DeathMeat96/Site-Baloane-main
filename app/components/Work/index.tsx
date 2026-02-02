"use client"
import Image from 'next/image';
import Link from 'next/link';



interface cardDataType {
    imgSrc: string;
    heading: string;
    subheading: string;
}

const cardData: cardDataType[] = [
    {
        imgSrc: '/images/Features/featureOne.svg',
        heading: "Efect Vizual Impresionant:",
        subheading: "Baloanele aduc un impact vizual puternic, datorită culorilor lor vibrante și formelelor diverse. Ele pot transforma rapid un spațiu obișnuit într-unul spectaculos, captând atenția și uimind invitații.",
      
    },
    {
        imgSrc: '/images/Features/featureOne.svg',
        heading: "Personalizare Fără Limite",
        subheading: "Balonul poate fi personalizat în funcție de nevoile și preferințele tale. Poți alege culorile și formele care se potrivesc cel mai bine cu tema evenimentului tău, creând un decor unic și memorabil.",
      
    },
    {
        imgSrc: '/images/Features/featureOne.svg',
        heading: "Adaptabilitate pentru Orice Eveniment",
        subheading: "Fie că organizezi o petrecere de copii, o nuntă, un eveniment corporate sau o petrecere tematică, baloanele sunt potrivite pentru orice tip de eveniment. ",
   
    },
    {
        imgSrc: '/images/Features/featureOne.svg',
        heading: "Ecologic și Reutilizabil",
        subheading: "Multe baloane moderne sunt fabricate din materiale biodegradabile sau reciclabile. De asemenea, unele aranjamente din baloane pot fi refolosite sau redistribuite pentru alte evenimente, contribuind la reducerea deșeurilor.",
   
    }

]

const Work = () => {
    return (
        <div className=''>
            <div className='mx-auto max-w-7xl px-6 2xl:h-[1200px]' id="about-section">
                <div className='text-center mb-14 pt-[200px] 2xl:pt-[350px] xs:pt-[150px] ' >
                        <p className='text-3xl lg:text-5xl font-semibold text-black'>De Ce Să Alegi Decorul din Baloane?</p>
    
                </div>
                <div className='grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-y-32 gap-x-10 xs:mt-8 mt-48 pt-48 xs:pt-0 '>
                        {cardData.map((items, i) => (
                            <div className='card-b p-8 relative rounded-3xl md:pt-32' key={i}>
                                <div className='work-img-bg rounded-full flex justify-center absolute top-[-80%] xs:top-[-50%] xs:hidden sm:top-[-40%] md:top-[-55%] lg:top-[-45%] left-[0%]'>
                                    <Image src={items.imgSrc} alt={items.imgSrc} width={510} height={10} />
                                </div>
                                <h3 className='text-2xl text-black font-semibold text-center mt-4'>{items.heading}</h3>
                                <p className='text-base font-normal text-black text-center text-opacity-70 mt-8'>{items.subheading}</p>
                                <div className='flex items-center justify-center'>
                                  
                                </div>
                            </div>
                        ))}
                 
                </div>
            </div>
        </div>

    )
}

export default Work;
