import { Disclosure } from '@headlessui/react';
import Link from 'next/link';
import React from 'react';
import { Bars3Icon } from '@heroicons/react/24/outline';
import Drawer from "./Drawer";
import Drawerdata from "./Drawerdata";
import Signindialog from './Signindialog';
import Image from 'next/image';
import Socials from './socials';



interface NavigationItem {
    name: string;
    href: string;
    current: boolean;
}

const navigation: NavigationItem[] = [
    { name: 'Home', href: '#home-section', current: false },
    { name: 'Gallery', href: '#gallery-section', current: false },
     { name: 'Panouri', href: '#panouri-section', current: false },
    { name: 'Contact', href: '#about-us-section', current: false },
   
]


interface socialLinks {
    imgSrc: string;
    link: string;
    width: number;
}

const socialLinks: socialLinks[] = [
    {
        imgSrc: '/images/Footer/facebook.svg',
        link: 'https://facebook.com',
        width: 10
    },
    {
        imgSrc: '/images/Footer/insta.svg',
        link: 'https://instagram.com',
        width: 14
    },
    {
        imgSrc: '/images/Footer/twitter.svg',
        link: 'https://twitter.com',
        width: 14
    },

]

function classNames(...classes: string[]) {
    return classes.filter(Boolean).join(' ')
}

const Navbar = () => {

    
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <Disclosure as="nav" className="navbar bg-purple  w-full absolute ">
            <>
                <div className="mx-auto max-w-[1400px] p-3 md:p-6 xl:px-8  ">
                    <div className=" flex h-16 xs:h-10 sm:h-10 items-center justify-between  ">
                        <div className="flex flex-1 items-center justify-between">

                            {/* LOGO */}

                            <div className="flex lg:hidden xs:pt-12 flex-shrink-0 items-center border-right">
                            <Link href="/#home-section" className='text-2xl font-semibold text-black ml-4'>
                                <Image src="/images/Logo/logo.png" alt="logo" width={100} height={100} />
                                </Link>
                            </div>
                            <div className="hidden lg:flex flex-shrink-0 items-center border-right pt-16 ">
                            <Link href="/#home-section" className='text-2xl font-semibold text-black ml-4'>
                                <Image src="/images/Logo/logo.png" alt="logo" width={128} height={128} />
                                </Link>
                            </div>
                            {/* LINKS */}
                            <div className="hidden lg:flex  items-center border-right  ">
                                <div className="flex justify-end space-x-4 ">
                                    {navigation.map((item) => (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            className={classNames(
                                                item.current ? 'bg-black' : 'navlinks hover:opacity-100',
                                                'px-3 py-4 rounded-md text-lg font-normal opacity-50 hover:text-black space-links'
                                            )}
                                            aria-current={item.href ? 'page' : undefined}
                                        >
                                            {item.name}
                                        </Link>
                                    ))}
                                </div>

                            </div>
                            
                            <div className='xs:hidden lg:flex '>

                               <Socials/>

                               </div>
                        </div>

                        {/* DRAWER FOR MOBILE VIEW */}

                        {/* DRAWER ICON */}

                        <div className='block lg:hidden'>
                            <Bars3Icon className="block h-6 w-6" aria-hidden="true" onClick={() => setIsOpen(true)} />
                        </div>

                        {/* DRAWER LINKS DATA */}

                        <Drawer isOpen={isOpen} setIsOpen={setIsOpen}>
                            <Drawerdata />
                        </Drawer>

                    </div>
                </div>
            </>
        </Disclosure>
    )
}

export default Navbar;
