import { footerSections, socialLinks } from "../../data";
import {
  FooterLogo,
  TwitterIcon,
  FacebookIcon,
  InstagramIcon,
} from "../svg/footer-icons";

const iconMap = {
  twitter: <TwitterIcon />,
  facebook: <FacebookIcon />,
  instagram: <InstagramIcon />,
} as const;

const Footer = () => {
  return (
    <footer className="bg-[#0D1117] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">

          <div className="col-span-2 md:col-span-1">
            <FooterLogo />
          </div>

       
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-base mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

 
          <div>
            <h3 className="font-semibold text-base mb-4">Connect with us</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-80 transition-opacity"
                  aria-label={social.name}
                >
                  {iconMap[social.icon]}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

 
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-center items-center gap-2 text-sm text-gray-300">
            <span className="text-lg">&copy;</span>
            <span>2024 God is Good Mobility</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
