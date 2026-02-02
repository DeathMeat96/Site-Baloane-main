import Link from "next/link";

// icons
import {
  RiYoutubeLine,
  RiInstagramLine,
  RiFacebookLine,
  RiTiktokLine,
} from "react-icons/ri";

import { FaWhatsapp } from "react-icons/fa";

const Socials: React.FC = () => {
  return (
    <div className="flex flex-row gap-8 text-3xl ">
      <Link href="https://wa.link/pny0nv">
        <div className="hover:text-accent transition-all duration-300 footer-icons">
          <FaWhatsapp />
        </div>
      </Link>
      <Link href="https://www.instagram.com/decor.din.baloane/">
        <div className="hover:text-accent transition-all duration-300 footer-icons">
          <RiInstagramLine />
        </div>
      </Link>
      <Link href="https://www.facebook.com/profile.php?id=61557834955802">
        <div className="hover:text-accent transition-all duration-300 footer-icons">
          <RiFacebookLine />
        </div>
      </Link>
    </div>
  );
};

export default Socials;
