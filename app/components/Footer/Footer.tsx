import Link from "next/link";
import Image from "next/image";
import Socials from "../Navbar/socials";

interface ProductType {
    id: number;
    section: string;
    link: string[];
}

interface SocialLink {
    imgSrc: string;
    link: string;
    width: number;
}

const socialLinks: SocialLink[] = [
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

const products: ProductType[] = [
    {
        id: 2,
        section: "Contact",
        link: ['Help/FAQ', 'Press', 'Affiliates', 'Hotel owners', 'Partners']
    }
]

const Footer = () => {
    return (
        <div className="mx-auto max-w-2xl pt-[190px] px-4 xs:max-w-xs sm:px-6 lg:max-w-7xl  lg:px-8 ">
            
            {/* All Rights Reserved */}
            <div className='py-10 md:flex items-center justify-between border-t border-t-bordertop'>
                <h4 className='text-darkgrey text-sm text-center md:text-start font-normal'>
                    @2024 - Decor din baloane. All Rights Reserved by <Link href="https://google.com/" target="_blank">CMD-DMC</Link>
                </h4>
            </div>
        </div>
    )
}

export default Footer;
