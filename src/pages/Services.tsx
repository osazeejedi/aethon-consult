import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Stethoscope, Database, ShieldCheck } from "lucide-react";

export default function Services() {
  return (
    <div className="pt-32 pb-24 px-8 max-w-7xl mx-auto">
      {/* Hero Section */}
      <header className="mb-24 flex flex-col md:flex-row items-end justify-between gap-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl"
        >
          <span className="text-primary font-semibold tracking-widest text-xs uppercase mb-4 block">Health Intelligence Portfolio</span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-none mb-8 text-on-surface">
            Architecting the <br/><span className="text-primary">Cognitive Clinic.</span>
          </h1>
          <p className="text-xl text-secondary leading-relaxed max-w-xl">
            Advancing global health outcomes through precision data engineering, clinical-grade AI, and strategic epidemiological foresight.
          </p>
        </motion.div>
        <div className="hidden md:block w-32 h-32 rounded-full bg-surface-container-high relative overflow-hidden">
          <div className="absolute inset-0 aethon-gradient opacity-20"></div>
          <div className="absolute inset-4 border border-primary/20 rounded-full animate-pulse"></div>
        </div>
      </header>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-32">
        {/* Pillar 1: Public Health Strategy */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          whileHover={{ y: -5 }}
          className="md:col-span-8 flex flex-col justify-between p-10 rounded-lg bg-surface-container-high overflow-hidden relative group shadow-sm"
        >
          <div className="relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-8 shadow-sm">
              <ShieldCheck className="text-primary w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight mb-6">Public Health Strategy & Consulting</h2>
            <p className="text-lg text-secondary mb-8 max-w-lg leading-relaxed">
              Navigating global health challenges with data-driven roadmaps to ensure equitable and resilient community outcomes.
            </p>
            <ul className="space-y-4 mb-10">
              {["Pathogen Surveillance Planning", "Resource Allocation Optimization", "Global Health Policy Analysis"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-on-surface font-medium">
                  <CheckCircle2 className="text-primary w-5 h-5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative z-10">
            <a className="inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all duration-300" href="#">
              Learn More <ArrowRight className="w-5 h-5" />
            </a>
          </div>
          <div className="absolute -right-16 -bottom-16 w-80 h-80 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
            <img 
              alt="Global Health Abstract" 
              className="w-full h-full object-cover rounded-full" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeRT0MFTB0DwBFb6lOIBdnpAj7UG1w1ev8YBQHD2-oIZh1_2c2NIcVI1YeRTPKfbuEuJUiZS5ejJkRY2y6xKKjlEF5QWKZcr7jguRh6DobvlhHXKpIdxBtl5JfF12-C-qA8G3XbxD3f_ifSsO60Udw0ZPTjveTr5KKoafxy6qFarfGlt-VFFKVr3TzoNDIIHa5g4sdBI_PCd1D9ij-u5so6NSObjLFAtVSGS1C6c50NeuoZW6n1EiRKNiexiPotjKd0O9EVPmJUqM"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.section>

        {/* Pillar 2: Clinical AI */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          whileHover={{ y: -5 }}
          className="md:col-span-4 p-10 rounded-lg bg-white border border-outline-variant/15 shadow-sm flex flex-col"
        >
          <div className="w-16 h-16 rounded-2xl bg-surface-container-low flex items-center justify-center mb-8">
            <Stethoscope className="text-primary w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight mb-4">Clinical AI Solutions</h2>
          <p className="text-secondary mb-8 leading-relaxed">
            Bespoke models designed for healthcare provider efficiency and precision diagnostic support.
          </p>
          <ul className="space-y-4 mb-12 flex-grow">
            {[
              "Predictive Patient Risk Scoring",
              "Automated Clinical Documentation",
              "Computer-Aided Imaging Analysis"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-on-surface">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <a className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:gap-3 transition-all" href="#">
            Learn More <ArrowRight className="w-4 h-4" />
          </a>
        </motion.section>

        {/* Pillar 3: Data Infrastructure */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          whileHover={{ y: -5 }}
          className="md:col-span-12 p-10 rounded-lg bg-on-background text-white flex flex-col md:flex-row items-center gap-12 shadow-xl"
        >
          <div className="md:w-1/2">
            <div className="w-14 h-14 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center mb-6">
              <Database className="text-primary-fixed-dim w-7 h-7" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight mb-4 text-surface-container-lowest">Epidemiological Data Infrastructure</h2>
            <p className="text-outline-variant mb-8 text-lg leading-relaxed opacity-80">
              Building the backbone for public health data. We engineer the pipelines that turn fragmented health signals into actionable population intelligence.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="font-bold text-sm mb-1">HL7/FHIR Integration</h4>
                <p className="text-xs text-slate-400">Interoperable data exchange layers.</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="font-bold text-sm mb-1">Real-time Bio-surveillance</h4>
                <p className="text-xs text-slate-400">Low-latency disease tracking systems.</p>
              </div>
            </div>
            <a className="inline-flex items-center gap-2 text-primary-fixed-dim font-bold hover:gap-3 transition-all" href="#">
              Learn More <ArrowRight className="w-5 h-5" />
            </a>
          </div>
          <div className="md:w-1/2 w-full h-64 md:h-full min-h-[300px] rounded-lg overflow-hidden relative">
            <img 
              alt="Medical Data Infrastructure" 
              className="absolute inset-0 w-full h-full object-cover grayscale opacity-40 mix-blend-screen" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEwrhPExrBusy6HDMAbuJPQQgRTbY1wB8Kev6Mr8-038tyBSkzo4QJdGIyvRHklBuSPjmjQl_GZfFlzIlMBsdZhMTJEgJZEheYT2_R4NWVNhb-4FLWJWlEyddYNPR9qo9YxFtghll4h8l1vNypVHjZN467HLPyzfZVtUDlN7t3KgYZxDKd9QHE0TSsYK1f8ae41SUewNuiZghFgSXiJHQaQNAwUsk9MtWF1WWuc2xcQTrKqg1iSf6Z2oKRMUugVrCQ5DelQVry1aY"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-on-background via-transparent to-transparent"></div>
          </div>
        </motion.section>
      </div>

      {/* Contact Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center text-center py-24 bg-surface-container-low rounded-xl"
      >
        <h3 className="text-3xl font-bold mb-6 tracking-tight">Ready to evolve your health enterprise?</h3>
        <p className="text-secondary max-w-lg mb-10 leading-relaxed">
          Connect with our clinical advisory team to discuss a customized engagement model tailored to your organization's specific intelligence needs.
        </p>
        <div className="flex gap-4">
          <button className="aethon-gradient text-white px-10 py-4 rounded-full font-bold shadow-lg hover:shadow-primary/20 transition-all active:scale-95">
            Schedule Consultation
          </button>
          <button className="px-10 py-4 rounded-full font-bold border border-outline text-on-surface hover:bg-white transition-all active:scale-95">
            View Health Case Studies
          </button>
        </div>
      </motion.section>
    </div>
  );
}
