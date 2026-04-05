import { motion } from "motion/react";
import { ArrowRight, Heart, Microscope, Cpu, Users } from "lucide-react";

export default function About() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-8 py-24 md:py-40 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:col-span-7 z-10"
          >
            <span className="text-primary font-semibold tracking-widest text-xs uppercase mb-6 block">Health Technology & Public Health</span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-on-background mb-8 leading-[1.1] -ml-1">
              Precision Health. <br/>Global Impact.
            </h1>
            <p className="text-lg md:text-xl text-secondary leading-relaxed max-w-xl mb-10">
              We bridge the gap between complex health informatics and large-scale public health strategy, delivering the clarity required to achieve global health equity.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="md:col-span-5 relative"
          >
            <div className="aspect-square rounded-lg overflow-hidden bg-surface-container-high relative shadow-2xl">
              <img 
                alt="Modern Medical Research Facility" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4gu-2R4nJzzjErV6P_9-908CjK83j5VhuNPfwHxNm0aWOyb_AMiaF1jfC14z2uq7zFrvE5eMzOLPkI8N6gaKps83vcVbyIXoB9rXohJ0DTsCciWUxfMQHRziaGEmB13Bp7dRm_-72jkgLwAc4h8MT84neXj2-vFzt7ZV5CIUGANKP-TpYlKBYYhMzixwOL8MXO-DTZWb2axUqdW8HQNfClUgAinmr7VSFE3UW_OT7M4Ow_f54D-h5EJr8QgHBTKpe0vDhkjVUPjY"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
            </div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-surface-container-highest/80 backdrop-blur-2xl rounded-lg p-6 shadow-2xl hidden md:flex flex-col justify-between">
              <Microscope className="text-primary w-10 h-10" />
              <div className="text-[10px] font-bold tracking-widest uppercase text-secondary">Health-Core v.4.0</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-surface-container-low py-32 px-8"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
          <div className="sticky top-32">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-8">Our Mission</h2>
            <p className="text-secondary text-lg mb-6 leading-relaxed">
              Founded at the intersection of epidemiological science and high-velocity health technology, Aethon Consult began with a commitment to global health equity through precision data.
            </p>
            <p className="text-secondary text-base leading-relaxed">
              We have spent a decade refining the methodology that translates granular health data into scalable public health interventions. Today, we serve as the strategic partners for organizations demanding health outcomes without compromise.
            </p>
            <div className="mt-12">
              <a className="text-primary font-bold inline-flex items-center gap-2 group" href="#">
                Explore our public health whitepapers
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
          <div className="space-y-12">
            {[
              { year: "2014", title: "The Epidemiological Foundation", desc: "Development of the 'Aethon Pulse,' a proprietary model for real-time disease surveillance and resource optimization.", color: "border-primary" },
              { year: "2018", title: "The Informatics Pivot", desc: "Expansion into digital health infrastructure, merging clinical precision with enterprise-grade data security.", color: "border-secondary" },
              { year: "Present", title: "The Health Equity Model", desc: "Recognized as the primary strategic partner for global health NGOs and tech-forward healthcare systems.", color: "border-outline-variant" }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2, duration: 0.6 }}
                className={`p-10 rounded-lg bg-surface-container-lowest shadow-sm border-l-4 ${item.color}`}
              >
                <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-4">{item.year} — {item.title}</h4>
                <p className="text-on-surface">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Values Section */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-32 px-8 max-w-7xl mx-auto"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-20 text-center">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-surface-container-high p-12 rounded-lg flex flex-col justify-between min-h-[320px] shadow-sm"
          >
            <Heart className="text-primary w-12 h-12 mb-8" />
            <div>
              <h3 className="text-2xl font-bold mb-4">Equity</h3>
              <p className="text-secondary">Commitment to universal health access. We leverage data to identify and dismantle barriers to quality care for all.</p>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
            className="bg-primary text-white p-12 rounded-lg flex flex-col justify-between min-h-[320px] shadow-xl z-10"
          >
            <Microscope className="text-white w-12 h-12 mb-8" />
            <div>
              <h3 className="text-2xl font-bold mb-4">Scientific Rigor</h3>
              <p className="text-primary-fixed-dim opacity-80">Excellence is measured in patient outcomes and population health metrics. Our strategy is built on evidence-based precision.</p>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-surface-container-high p-12 rounded-lg flex flex-col justify-between min-h-[320px] shadow-sm"
          >
            <Cpu className="text-primary w-12 h-12 mb-8" />
            <div>
              <h3 className="text-2xl font-bold mb-4">Informatics</h3>
              <p className="text-secondary">Constant evolution of health tech. We engineer the digital frameworks that modernize the future of medicine.</p>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Team Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="bg-surface-container-lowest py-32 px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-bold tracking-tight mb-6">Expert Profiles</h2>
              <p className="text-secondary text-lg">Our leadership team comprises medical doctors, senior health informatics specialists, and public health data scientists.</p>
            </div>
            <button className="border border-outline-variant text-primary px-8 py-3 rounded-full font-semibold hover:bg-surface-container-low transition-all active:scale-95">
              View Leadership
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { name: "Dr. Ekene Ogheneochuko Diakparomre", role: "CEO & Chief Medical Officer", desc: "PharmD. Senior Technical officer for global health strategy at FHI360.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCibNPmnB2BoT2sA91xxQxbOZh9stMl82Yfo4etY-8CWun5icsjItgBPZ8nQ3pBCjOUYh8GcFc60KmrVsBVdzS8m-0tK0XzH3t3lNoRKWoRa9JpthYJPZNN0kGUl6jr84Xtm-jgdjh2uuW2gHN8nbH4itYgal7YRUA6nzBrLK12kQqvMBi0ZKh2kGRB5wBFUHP2wab5Jitw7B1i7mAnXUmEGy-6zIdsXawvFp8QObAJWKnFUbuw2k385bupTMFUgxTFgc_d9zde_H8" },
              // { name: "Elena Vance", role: "Head of Health Informatics", desc: "Systems Architect specializing in EHR interoperability and clinical data flows.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAVwKZmApqn7JthUHLSgGzrPZq0mTRR0knleowQi5ApePPUl1TwqCqb6o82_epivzAv6vsaIAv6-Y5dhAWCtVcMEJZQfBzZLJ2sgdltHqaN1lfGFHz9byNoYwlRINCeLCKBbevfnGD3dFpJ6STXtxzcAYxy_nC4W5STwj4uOdGxlud9h9mNVE55yJvY0SlMa4_lit73866qrnk2pdfCU3rlQ6onU7GyIVNaQVUypf31PCMedV-RyEDEnakblQfwQlOwMKQSDGdzc18" },
              // { name: "Julian Brooks", role: "Chief Health Data Scientist", desc: "Pioneer in predictive bio-modeling. Expert in large-scale population health data.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBAK4ZPipPqM_gnEI4uE_36p9fT0bSVmEkLLoeGRtOrlFFVzktyl5-h-QfF0OoiSmLgN7pmZoF8mbvYFi2kAtd0AkTNUph74NLinTlboy4_OsYfoi93c_OU5jj7DtJcN8h8dVPZGMmFPBxq3kbooxjNBeSlWS9N3qux7IM-PlqDyuyNBO6XPXhqN6H-mdSuU_YhodBSZ8wTPzgwt1DIFvhinTeKdePzQ508KG92y3oSuxxIuH7WLu9-YdZflIQwnhY-NWBf5YliQaQ" },
              // { name: "Sarah Chen", role: "Director of Health Innovation", desc: "Focuses on AI diagnostics and telemedicine integration for rural healthcare.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfWit6svHDa3I65uaxOnJHNjQchhc6yJtBQFFvyBnOyTN-UxJUl1uJpnEXtfuHTBj-GcJ7kAgugEpp_JhgzNY7Nok0nDSisnq0ad0iwSTAQdE6RJ23ZX-Pd4uI9ihddxPCaaRj73BYpd5bCJtVEvBbJUNNCLCm6GVY6AlJFTcTXUdrdGT2ODH2NtUY_c7wrov8bwp2v_N_20DKUg9vygKY7CNUIFZkhnXrXl5vZpI-BQkxNFGZZdZsZePo-l6-u-jjDa7pJMyU4TE" }
            ].map((member, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <div className="aspect-[4/5] bg-surface-container-high rounded-lg mb-6 overflow-hidden relative shadow-sm">
                  <img 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105" 
                    src={member.img}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="text-xl font-bold mb-1">{member.name}</h4>
                <p className="text-xs text-primary uppercase tracking-widest font-semibold mb-3">{member.role}</p>
                <p className="text-xs text-secondary leading-relaxed">{member.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-32 px-8"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 tracking-tight">Ready to transform public health?</h2>
          <p className="text-lg text-secondary mb-12">Connect with our health tech consultants to schedule a precision health audit.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="aethon-gradient text-white px-12 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all active:scale-95">
              Get Started
            </button>
            <button className="border border-outline-variant text-primary px-12 py-4 rounded-full font-bold text-lg hover:bg-surface-container-high transition-all active:scale-95">
              Consult with Experts
            </button>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
