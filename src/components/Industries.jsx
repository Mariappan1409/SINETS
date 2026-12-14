import { motion } from "framer-motion";
import {
  FaLandmark,
  FaHospital,
  FaGraduationCap,
  FaIndustry,
  FaShoppingBag,
  FaHotel,
  FaBuilding,
  FaOilCan,
  FaTruck,
  FaUniversity,
} from "react-icons/fa";

const industries = [
  { icon: FaLandmark, name: "Government" },
  { icon: FaHospital, name: "Healthcare" },
  { icon: FaGraduationCap, name: "Education" },
  { icon: FaIndustry, name: "Manufacturing" },
  { icon: FaShoppingBag, name: "Retail" },
  { icon: FaHotel, name: "Hospitality" },
  { icon: FaBuilding, name: "Commercial Buildings" },
  { icon: FaOilCan, name: "Oil & Gas" },
  { icon: FaTruck, name: "Logistics" },
  { icon: FaUniversity, name: "Financial Institutions" },
];

function Industries() {
  return (
    <section id="industries" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            Sectors
          </span>
          <h2 className="mb-4 text-3xl font-bold text-navy sm:text-4xl">Industries We Serve</h2>
          <p className="text-base text-text sm:text-lg">
            Delivering tailored technology solutions across diverse sectors throughout the Kingdom
            of Saudi Arabia.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center rounded-2xl border border-border bg-light-bg p-6 text-center shadow-sm transition-shadow hover:border-primary/30 hover:shadow-lg"
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-accent">
                <industry.icon size={22} />
              </div>
              <h3 className="text-sm font-semibold text-navy sm:text-base">{industry.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Industries;
