import { FaLinkedinIn, FaFacebookF, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import logo from "../assets/images/sinets-logo.png";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const serviceLinks = [
  "Network Infrastructure",
  "Cyber Security",
  "Structured Cabling",
  "Cloud Services",
  "CCTV Surveillance",
  "ELV Systems",
];

const socialLinks = [
  { icon: FaLinkedinIn, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: FaFacebookF, href: "https://facebook.com", label: "Facebook" },
  { icon: FaWhatsapp, href: "https://wa.me/966555195503", label: "WhatsApp" },
  { icon: FaEnvelope, href: "mailto:info@sinetsolutions.com", label: "Email" },
];

function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <img
              src={logo}
              alt="SINETS Logo"
              className="mb-4 h-14 w-auto rounded-lg bg-white p-2"
            />
            <p className="text-sm leading-relaxed text-gray-300">
              Seamlessly Connecting Your World. Premium IT infrastructure and network solutions across Saudi Arabia.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-bold">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-gray-300 transition-colors hover:text-accent">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-bold">Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a href="#services" className="text-sm text-gray-300 transition-colors hover:text-accent">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-bold">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>Building No. 5461, King Abdulaziz Road, Dammam, Saudi Arabia</li>
              <li>
                <a href="tel:+966555195503" className="hover:text-accent">
                  +966 55 519 5503
                </a>
              </li>
              <li>
                <a href="mailto:info@sinetsolutions.com" className="hover:text-accent">
                  info@sinetsolutions.com
                </a>
              </li>
            </ul>
            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-all hover:scale-110 hover:bg-primary"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-gray-400">
          © 2026 SMART INTEGRATION & NETWORK SOLUTIONS. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
