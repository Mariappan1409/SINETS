import { motion } from "framer-motion";
import {
  FaUserTie,
  FaAward,
  FaDollarSign,
  FaMicrochip,
  FaHeadset,
  FaCogs,
  FaRocket,
  FaCheckCircle,
} from "react-icons/fa";

const reasons = [
  {
    icon: FaUserTie,
    title: "Experienced Engineers",
    description: "Certified professionals with deep expertise in enterprise IT solutions.",
  },
  {
    icon: FaAward,
    title: "Quality Service",
    description: "Industry-leading standards in every project we design and deliver.",
  },
  {
    icon: FaDollarSign,
    title: "Affordable Solutions",
    description: "Competitive pricing without compromising on quality or performance.",
  },
  {
    icon: FaMicrochip,
    title: "Latest Technology",
    description: "Cutting-edge tools and platforms to keep your business ahead.",
  },
  {
    icon: FaHeadset,
    title: "24/7 Support",
    description: "Round-the-clock technical support whenever you need assistance.",
  },
  {
    icon: FaCogs,
    title: "Customized Solutions",
    description: "Tailored technology strategies aligned with your business goals.",
  },
  {
    icon: FaRocket,
    title: "Fast Deployment",
    description: "Efficient project execution with minimal disruption to operations.",
  },
  {
    icon: FaCheckCircle,
    title: "Reliable Maintenance",
    description: "Proactive maintenance programs for long-term system reliability.",
  },
];

function WhyChooseUs() {
  return (
    <section className="bg-light-bg py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            Our Advantages
          </span>
          <h2 className="mb-4 text-3xl font-bold text-navy sm:text-4xl">Why Choose Us</h2>
          <p className="text-base text-text sm:text-lg">
            Partner with a trusted technology provider committed to excellence, innovation, and
            your long-term success.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ scale: 1.03 }}
              className="rounded-2xl bg-white p-6 text-center shadow-md transition-shadow hover:shadow-xl"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-white">
                <item.icon size={24} />
              </div>
              <h3 className="mb-2 text-lg font-bold text-navy">{item.title}</h3>
              <p className="text-sm leading-relaxed text-text">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
