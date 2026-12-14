import { motion } from "framer-motion";
import {
  FaEthernet,
  FaNetworkWired,
  FaWifi,
  FaBroadcastTower,
  FaServer,
  FaHdd,
  FaCloud,
  FaCubes,
  FaShieldAlt,
  FaFireAlt,
  FaVideo,
  FaDoorOpen,
  FaFingerprint,
  FaPhoneAlt,
  FaUsers,
  FaBuilding,
  FaTools,
  FaProjectDiagram,
  FaLink,
  FaWrench,
} from "react-icons/fa";

const services = [
  {
    icon: FaEthernet,
    title: "Structured Cabling",
    description: "Professional copper and fiber cabling systems for reliable connectivity.",
  },
  {
    icon: FaNetworkWired,
    title: "Network Infrastructure",
    description: "Scalable LAN/WAN design, deployment, and optimization for enterprises.",
  },
  {
    icon: FaWifi,
    title: "Wireless Networking",
    description: "High-performance wireless solutions for seamless mobility and coverage.",
  },
  {
    icon: FaBroadcastTower,
    title: "Enterprise WiFi Solutions",
    description: "Secure, managed WiFi networks for offices, campuses, and facilities.",
  },
  {
    icon: FaServer,
    title: "Server Installation",
    description: "Expert server setup, configuration, and integration for your business.",
  },
  {
    icon: FaHdd,
    title: "Storage Solutions",
    description: "SAN, NAS, and hybrid storage systems for data protection and growth.",
  },
  {
    icon: FaCloud,
    title: "Cloud Services",
    description: "Cloud migration, hosting, and managed services for modern businesses.",
  },
  {
    icon: FaCubes,
    title: "Virtualization",
    description: "VMware and Hyper-V virtualization to maximize IT resource efficiency.",
  },
  {
    icon: FaShieldAlt,
    title: "Cyber Security",
    description: "Comprehensive security assessments and protection for your digital assets.",
  },
  {
    icon: FaFireAlt,
    title: "Firewall Solutions",
    description: "Next-generation firewalls to safeguard networks from evolving threats.",
  },
  {
    icon: FaVideo,
    title: "CCTV Surveillance",
    description: "IP-based surveillance systems with remote monitoring and analytics.",
  },
  {
    icon: FaDoorOpen,
    title: "Access Control Systems",
    description: "Smart access control for secure entry management across facilities.",
  },
  {
    icon: FaFingerprint,
    title: "Biometric Attendance",
    description: "Fingerprint and facial recognition systems for workforce management.",
  },
  {
    icon: FaPhoneAlt,
    title: "IP Telephony",
    description: "VoIP and unified communication solutions for modern workplaces.",
  },
  {
    icon: FaUsers,
    title: "Video Conferencing",
    description: "Professional AV and conferencing systems for seamless collaboration.",
  },
  {
    icon: FaBuilding,
    title: "ELV Systems",
    description: "Extra low voltage systems including PA, BMS, and smart building tech.",
  },
  {
    icon: FaTools,
    title: "AMC Support",
    description: "Annual maintenance contracts for uninterrupted system performance.",
  },
  {
    icon: FaProjectDiagram,
    title: "IT Consulting",
    description: "Strategic IT planning and advisory services tailored to your goals.",
  },
  {
    icon: FaLink,
    title: "System Integration",
    description: "Unified integration of diverse technology platforms and systems.",
  },
  {
    icon: FaWrench,
    title: "Annual Maintenance",
    description: "Proactive maintenance and support to ensure long-term reliability.",
  },
];

function Services() {
  return (
    <section id="services" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            What We Offer
          </span>
          <h2 className="mb-4 text-3xl font-bold text-navy sm:text-4xl">Our Services</h2>
          <p className="text-base text-text sm:text-lg">
            Comprehensive technology solutions designed to meet the evolving needs of modern
            enterprises across Saudi Arabia.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ scale: 1.03 }}
              className="group rounded-2xl border border-border bg-light-bg p-6 shadow-sm transition-shadow hover:shadow-xl"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white transition-colors group-hover:bg-navy">
                <service.icon size={22} />
              </div>
              <h3 className="mb-2 text-lg font-bold text-navy">{service.title}</h3>
              <p className="text-sm leading-relaxed text-text">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
