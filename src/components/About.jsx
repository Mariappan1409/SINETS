import { motion } from "framer-motion";
import { FaBullseye, FaEye } from "react-icons/fa";

function About() {
  return (
    <section id="about" className="bg-light-bg py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            About Us
          </span>
          <h2 className="mb-6 text-3xl font-bold text-navy sm:text-4xl">Who We Are</h2>
          <p className="text-base leading-relaxed text-text sm:text-lg">
            SMART INTEGRATION & NETWORK SOLUTIONS (SINETS) is a leading technology solutions
            provider based in Dammam, Saudi Arabia. We specialize in delivering reliable,
            scalable, and future-ready IT infrastructure, networking, security, ELV, and smart
            technology solutions for businesses of all sizes.
          </p>
          <p className="mt-4 text-base leading-relaxed text-text sm:text-lg">
            Our experienced engineering team is committed to designing, implementing, and
            maintaining technology solutions that improve operational efficiency, security, and
            business continuity.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl bg-white p-8 shadow-lg"
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <FaBullseye size={26} />
            </div>
            <h3 className="mb-3 text-xl font-bold text-navy">Our Mission</h3>
            <p className="leading-relaxed text-text">
              Deliver innovative, reliable, and cost-effective technology solutions that empower
              businesses.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl bg-white p-8 shadow-lg"
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 text-primary">
              <FaEye size={26} />
            </div>
            <h3 className="mb-3 text-xl font-bold text-navy">Our Vision</h3>
            <p className="leading-relaxed text-text">
              Become one of the leading technology solution providers in the Middle East through
              innovation, quality, and customer satisfaction.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
