import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaUser,
} from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact Form Submitted:", formData);
    alert("Thank you! Your message has been received. We will contact you shortly.");
    setFormData({ name: "", email: "", phone: "", company: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            Get In Touch
          </span>
          <h2 className="mb-4 text-3xl font-bold text-navy sm:text-4xl">Contact Us</h2>
          <p className="text-base text-text sm:text-lg">
            Reach out to our team for inquiries, project consultations, or support.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8 space-y-6">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <h3 className="mb-1 font-bold text-navy">Office Address</h3>
                  <p className="text-sm leading-relaxed text-text">
                    Building No. 5461, King Abdulaziz Road,
                    <br />
                    Dammam, Saudi Arabia
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <FaPhone size={20} />
                </div>
                <div>
                  <h3 className="mb-1 font-bold text-navy">Phone</h3>
                  <a href="tel:+966555195503" className="text-sm text-text hover:text-primary">
                    +966 55 519 5503
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <h3 className="mb-1 font-bold text-navy">Email</h3>
                  <a
                    href="mailto:info@sinetsolutions.com"
                    className="text-sm text-text hover:text-primary"
                  >
                    info@sinetsolutions.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <FaClock size={20} />
                </div>
                <div>
                  <h3 className="mb-1 font-bold text-navy">Working Hours</h3>
                  <p className="text-sm text-text">
                    Sunday – Thursday: 8:00 AM – 6:00 PM
                    <br />
                    Friday – Saturday: Closed
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-primary">
                  <FaUser size={20} />
                </div>
                <div>
                  <h3 className="mb-1 font-bold text-navy">Project Engineer</h3>
                  <p className="text-sm text-text">Anish Raj</p>
                  <a
                    href="mailto:anish.raj@sinetsolutions.com"
                    className="text-sm text-text hover:text-primary"
                  >
                    anish.raj@sinetsolutions.com
                  </a>
                  <br />
                  <a href="tel:+966561306086" className="text-sm text-text hover:text-primary">
                    +966 56 130 6086
                  </a>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border shadow-md">
              <iframe
                title="SINETS Office Location - Dammam, Saudi Arabia"
                src="https://maps.google.com/maps?q=King+Abdulaziz+Road+Dammam+Saudi+Arabia&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="h-64 w-full border-0"
                loading="lazy"
                allowFullScreen
              />
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border bg-light-bg p-8 shadow-lg"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-navy">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-navy">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="+966 XX XXX XXXX"
                />
              </div>
              <div>
                <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-navy">
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="Company name"
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-navy">
                Subject *
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                placeholder="How can we help?"
              />
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full resize-none rounded-lg border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                placeholder="Tell us about your project..."
              />
            </div>

            <button
              type="submit"
              className="mt-6 w-full rounded-lg bg-primary py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:scale-[1.02] hover:bg-navy"
            >
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
