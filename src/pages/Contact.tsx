import { motion } from "motion/react";
import { ArrowRight, BadgeCheck } from "lucide-react";

export default function Contact() {
  return (
    <div className="pt-32 pb-24 px-8 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col lg:flex-row gap-20 items-start">
        {/* Left: Form Section */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-3/5"
        >
          <div className="mb-12">
            <span className="text-primary font-semibold tracking-widest text-xs uppercase mb-4 block">Precision Health Services</span>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tighter text-on-background mb-6 leading-tight">
              Book Your Health Intelligence Assessment
            </h1>
            <p className="text-lg text-secondary max-w-xl leading-relaxed">
              Scale your clinical outcomes with sovereign AI infrastructure. Our specialists will audit your health data architecture and define a roadmap for HIPAA-compliant intelligence integration.
            </p>
          </div>
          
          <form className="space-y-8 bg-surface-container-lowest p-8 md:p-12 rounded-lg shadow-sm border border-outline-variant/10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative group">
                <label className="text-[10px] uppercase tracking-widest font-bold text-secondary mb-2 block">Name</label>
                <input 
                  className="w-full bg-surface-container-highest/10 border-0 border-b border-outline-variant/30 px-0 py-3 focus:ring-0 focus:border-primary transition-all text-on-background placeholder:text-outline-variant/50" 
                  placeholder="Dr. Julian Vane" 
                  type="text"
                />
              </div>
              <div className="relative group">
                <label className="text-[10px] uppercase tracking-widest font-bold text-secondary mb-2 block">Professional Email</label>
                <input 
                  className="w-full bg-surface-container-highest/10 border-0 border-b border-outline-variant/30 px-0 py-3 focus:ring-0 focus:border-primary transition-all text-on-background placeholder:text-outline-variant/50" 
                  placeholder="j.vane@healthsystem.org" 
                  type="email"
                />
              </div>
            </div>
            
            <div className="relative group">
              <label className="text-[10px] uppercase tracking-widest font-bold text-secondary mb-2 block">Organization Type</label>
              <select className="w-full bg-surface-container-highest/10 border-0 border-b border-outline-variant/30 px-0 py-3 focus:ring-0 focus:border-primary transition-all text-on-background appearance-none cursor-pointer">
                <option>Hospital System</option>
                <option>Government Health Agency</option>
                <option>Health Tech Startup</option>
                <option>Pharmaceutical Enterprise</option>
                <option>Research Institute</option>
                <option>Other</option>
              </select>
            </div>
            
            <div className="relative group">
              <label className="text-[10px] uppercase tracking-widest font-bold text-secondary mb-2 block">Area of Interest</label>
              <textarea 
                className="w-full bg-surface-container-highest/10 border-0 border-b border-outline-variant/30 px-0 py-3 focus:ring-0 focus:border-primary transition-all text-on-background placeholder:text-outline-variant/50 resize-none" 
                placeholder="Please describe your clinical data challenges or specific research goals..." 
                rows={4}
              />
            </div>
            
            <button className="w-full md:w-auto aethon-gradient text-white px-12 py-4 rounded-full font-bold tracking-tight hover:opacity-90 transition-all active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
              Submit Assessment Request
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </motion.div>

        {/* Right: Trust Signals */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-2/5 flex flex-col gap-12 lg:sticky lg:top-32"
        >
          {/* Trust Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="bg-surface-container-low p-10 rounded-lg relative overflow-hidden border-l-4 border-primary shadow-sm"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <BadgeCheck className="text-primary w-5 h-5" />
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Clinical Validation</span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-on-background mb-8 leading-snug">
                "Aethon's framework reduced our diagnostics latency by 40% while maintaining absolute compliance with global data privacy standards."
              </h3>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container-highest shadow-inner">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8bg_9syQG4xxTU7DZhQy-Z_2k-ClQ0kIpbEG3RDUpzEJeOB2l7s2jv0VYYH4iSuBWHw79WjYlwjFknpX4NT7wAq3VKvigh8eaOsz47_clTPynYXzJOgUp2hWrxG_eJDFS1TY8nHOOwsSOV5B81q-0vgdl8-wD1AycZi5GGHpmBl1HTvoknD6OLy7zQysjTnoyI0IPSzxgEerDvMIgLNwXDDo1Ee1-bsc7xGcTClSktD-idMhAMeCKKghf_iXx7dnie61cMgGf1P4"
                    alt="Dr. Marcus Thorne"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-on-background">Dr. Marcus Thorne</p>
                  <p className="text-xs text-secondary">Chief Medical Officer, Vertex Health</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
          </motion.div>

          {/* Enterprise Ticker */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <p className="text-[10px] uppercase tracking-widest font-bold text-secondary mb-8 opacity-60">Empowering Leading Health Systems</p>
            <div className="grid grid-cols-2 gap-y-8 gap-x-12 items-center opacity-40">
              {["VERTEX HEALTH", "NEXUS MED", "QUANTUM LABS", "LITHIC BIOTECH", "AURA CARE", "SYNERGY CLINIC"].map((brand) => (
                <div key={brand} className="text-lg font-black tracking-tighter text-on-background whitespace-nowrap">
                  {brand}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Asymmetric Image */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-8 rounded-lg overflow-hidden shadow-2xl h-64 lg:h-80 group relative"
          >
            <img 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXqrG3F-Pz12aiYMVHyzaf5o02sGRoCUM7BYjmGo9Q_z-Y28QWfJLwHvY_gJX0nE2abo1nT6txqGkegEolWLdeM4vFRocqvdxqu-om-vAjGRVcBorKB-4LCan3mJ3APrE9DKA6vd6ZZguS9G0m_RvvyF21iACtsZH0IpgsZ_Xerq8J8Z6onoi00nvK-rbQeDj-uSv-ulRtOhMoc5PhEe2QRny8QtTXV31XWITMvOyi2x7vWI2h_lrN_CWAAe1FUfBeGESNgE8z_eo"
              alt="Clinical visualization"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
