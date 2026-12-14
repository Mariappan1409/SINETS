import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaTag } from "react-icons/fa";

const projects = [
  {
    name: "Corporate Network Infrastructure",
    location: "Dammam, KSA",
    category: "Network Infrastructure",
    description:
      "Complete LAN/WAN design and deployment for a multi-floor corporate headquarters with redundant connectivity.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
  },
  {
    name: "Hospital Security & Surveillance",
    location: "Khobar, KSA",
    category: "CCTV Surveillance",
    description:
      "IP-based CCTV and access control integration across a healthcare facility with 24/7 monitoring capabilities.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&q=80",
  },
  {
    name: "Smart Campus WiFi Deployment",
    location: "Riyadh, KSA",
    category: "Enterprise WiFi",
    description:
      "Enterprise-grade wireless network covering classrooms, labs, and administrative buildings for seamless connectivity.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&q=80",
  },
  {
    name: "Data Center & Server Room Setup",
    location: "Jubail, KSA",
    category: "Server Installation",
    description:
      "Server room design, rack installation, UPS integration, and structured cabling for an industrial client.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
  },
  {
    name: "Retail Chain ELV Systems",
    location: "Eastern Province, KSA",
    category: "ELV Systems",
    description:
      "Integrated PA, CCTV, and access control systems deployed across multiple retail outlets in the region.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80",
  },
  {
    name: "Oil & Gas Facility Cyber Security",
    location: "Ras Tanura, KSA",
    category: "Cyber Security",
    description:
      "Next-generation firewall deployment and network segmentation for critical industrial infrastructure.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&q=80",
  },
];

function Projects() {
  return (
    <section id="projects" className="bg-light-bg py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            Portfolio
          </span>
          <h2 className="mb-4 text-3xl font-bold text-navy sm:text-4xl">Our Projects</h2>
          <p className="text-base text-text sm:text-lg">
            Showcasing our expertise in delivering successful technology projects across Saudi
            Arabia.
          </p>
        </motion.div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group overflow-hidden rounded-2xl bg-white shadow-md transition-shadow hover:shadow-xl"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
                <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary">
                  <FaTag size={10} />
                  {project.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="mb-2 text-lg font-bold text-navy">{project.name}</h3>
                <p className="mb-3 flex items-center gap-1.5 text-sm text-text">
                  <FaMapMarkerAlt className="text-primary" size={12} />
                  {project.location}
                </p>
                <p className="text-sm leading-relaxed text-text">{project.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
