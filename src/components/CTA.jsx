import { motion } from "framer-motion";

function CTA() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-24">
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-navy to-primary" />
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80')",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 text-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Ready to Transform Your IT Infrastructure?
          </h2>
          <p className="mb-10 text-base text-gray-200 sm:text-lg">
            Let our expert team design and implement technology solutions that drive your business
            forward. Get in touch today for a free consultation.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#contact"
              className="rounded-lg bg-white px-8 py-3.5 text-sm font-semibold text-primary shadow-lg transition-all hover:scale-105"
            >
              Request a Quote
            </a>
            <a
              href="tel:+966555195503"
              className="rounded-lg border-2 border-white/40 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:border-white hover:bg-white/10"
            >
              Call Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default CTA;
