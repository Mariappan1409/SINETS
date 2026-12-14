import { motion } from "framer-motion";
import {
  FaNetworkWired,
  FaShieldAlt,
  FaCloud,
  FaServer,
  FaWifi,
  FaVideo,
} from "react-icons/fa";

const floatingIcons = [
  { icon: FaNetworkWired, top: "10%", left: "15%", delay: 0 },
  { icon: FaShieldAlt, top: "20%", right: "10%", delay: 0.5 },
  { icon: FaCloud, top: "55%", left: "8%", delay: 1 },
  { icon: FaServer, bottom: "20%", right: "15%", delay: 1.5 },
  { icon: FaWifi, top: "40%", right: "25%", delay: 0.8 },
  { icon: FaVideo, bottom: "30%", left: "20%", delay: 1.2 },
];

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&q=80')",
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-navy/95 via-primary/80 to-navy/90" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 lg:grid-cols-2 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-accent backdrop-blur-sm">
            Seamlessly Connecting Your World
          </span>
          <h1 className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Smart Integration &{" "}
            <span className="text-accent">Network Solutions</span>
          </h1>
          <p className="mb-8 max-w-xl text-base leading-relaxed text-gray-200 sm:text-lg">
            Providing innovative IT infrastructure, networking, security, surveillance,
            structured cabling, ELV systems, cloud solutions, and enterprise technology
            services across Saudi Arabia.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-lg bg-white px-8 py-3.5 text-sm font-semibold text-primary shadow-lg transition-all hover:scale-105 hover:shadow-xl"
            >
              Get Started
            </a>
            <a
              href="#contact"
              className="rounded-lg border-2 border-white/40 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/10"
            >
              Contact Us
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative hidden h-[420px] lg:block"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
            <img
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80"
              alt="Technology infrastructure illustration"
              className="relative z-10 h-80 w-80 rounded-2xl object-cover shadow-2xl ring-4 ring-white/20"
              loading="lazy"
            />
          </div>

          {floatingIcons.map(({ icon: Icon, delay, ...position }, index) => (
            <motion.div
              key={index}
              className="absolute z-20 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-accent shadow-lg backdrop-blur-md"
              style={position}
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay }}
            >
              <Icon size={22} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
