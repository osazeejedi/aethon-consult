import { motion } from "motion/react";
import { ArrowRight, Globe, BarChart3, ClipboardList, Activity } from "lucide-react";

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden hero-mesh px-8 py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 z-10"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed text-[10px] font-bold tracking-widest uppercase mb-6">
              Global Health Excellence
            </span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-on-background mb-8 leading-[1.1]">
              Architecting the Future of <span className="text-primary">Public Health</span>
            </h1>
            <p className="text-xl text-secondary max-w-xl mb-12 leading-relaxed">
              Bridging the gap between epidemiological data and actionable health policy. We empower health enterprises with AI-driven intelligence for population wellness.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="aethon-gradient text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform active:scale-95">
                Request a Health Audit
              </button>
              <button className="px-10 py-4 rounded-full border border-outline-variant text-primary font-bold text-lg hover:bg-surface-container-low transition-colors active:scale-95">
                View Outcomes →
              </button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative w-full aspect-square rounded-xl overflow-hidden shadow-2xl">
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCef_pHu9kQBTVtIelJ9EZWiuxVlr2deMvmQx9O95LQjh3Zptty9oCqcERbWMBZbbAl3jUAF4U7AemJLHspG1_IQbpd2zDMUjSlYIvlcuZpmFW2isY7Ylt9A_6MB9Oj2_TUV7AYoIztzBmnN456MPcAuWWM0naabhH-TMLZ2wNIqVE_QofYwTBttyzcw2KL7gySP6JHJi0W3-o2ZWbfPnnflS9x337jMLZ-EljZjh7ST_2vYJCbPj4szpd3UGy8Pk5kUbHzCrvfkMQ"
                alt="DNA visualization"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
            </div>
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"></div>
          </motion.div>
        </div>
      </section>

      {/* Strategic Pillars */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="py-32 px-8 bg-surface-container-low"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <h2 className="text-4xl font-black tracking-tight text-on-background mb-4">Strategic Health Pillars</h2>
            <p className="text-secondary max-w-2xl text-lg">Harnessing the architecture of health intelligence to redefine global system efficiency.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -5 }}
              className="md:col-span-2 bg-surface-container-lowest rounded-lg p-12 flex flex-col justify-between shadow-sm hover:shadow-md transition-all relative overflow-hidden group"
            >
              <div className="z-10">
                <Globe className="text-primary w-12 h-12 mb-8" />
                <h3 className="text-3xl font-bold text-on-background mb-4">Public Health Development</h3>
                <p className="text-secondary text-lg max-w-md leading-relaxed">Strengthening health systems and policy frameworks to ensure sustainable health outcomes and resilient community infrastructure.</p>
              </div>
              <div className="mt-12 flex items-center gap-4 text-primary font-bold group-hover:gap-6 transition-all">
                Strengthen Your Systems <ArrowRight className="w-5 h-5" />
              </div>
              <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 group-hover:opacity-20 transition-opacity">
                <img 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCh4hu4_eB0lwdvg3K-uCsFrwjM-KafNzrla4zx9KdTkK2wlAD_iQOouZddJOpJOmrlAaPPLYZcWsSCmC5p2pz6y4YPBEQMMrLbMKDY4k6H42mYpNYnqL65NPyiKeIqXAk_WjIJ9ia7GRfYTlt6ShVlbbeEV7me9WFatbYUjJ6A8_M4G0YWJLZ-88dAqQg-zOfX-bvyQ_vF6FU0ZrUU5dAwFv2VcZKUMNZxyzmbhaHEG62Emn_KI-db44T0yWkGOJiyQTjxisJk9FQ"
                  alt="Health map"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -5 }}
              className="bg-primary p-12 rounded-lg text-white flex flex-col shadow-xl"
            >
              <BarChart3 className="text-white w-12 h-12 mb-8" />
              <h3 className="text-2xl font-bold mb-4">Health Data Analytics</h3>
              <p className="text-primary-fixed-dim text-sm leading-relaxed mb-auto opacity-80">Epidemiological modeling and population health insights derived from multi-source clinical data streams.</p>
              <button className="mt-8 bg-white text-primary px-6 py-3 rounded-full font-bold text-sm w-fit hover:bg-primary-fixed transition-colors active:scale-95">
                View Analytics Docs
              </button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ y: -5 }}
              className="bg-surface-container-highest p-12 rounded-lg flex flex-col justify-between group shadow-sm"
            >
              <div>
                <ClipboardList className="text-secondary w-12 h-12 mb-8" />
                <h3 className="text-2xl font-bold text-on-background mb-4">Enterprise Health AI</h3>
                <p className="text-secondary text-sm leading-relaxed">Deploying clinical decision support systems and AI-driven operational tools for modern healthcare providers.</p>
              </div>
              <div className="mt-8 text-primary font-bold flex items-center gap-2 cursor-pointer hover:gap-3 transition-all">
                Clinical Solutions <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              whileHover={{ y: -5 }}
              className="md:col-span-2 bg-surface-container-high rounded-lg p-12 flex items-center gap-12 group shadow-sm"
            >
              <div className="flex-1">
                <h3 className="text-3xl font-bold text-on-background mb-4">Data-Driven Policy</h3>
                <p className="text-secondary text-lg leading-relaxed">Cleaning, structuring, and enriching longitudinal health data to provide a high-fidelity foundation for legislative action.</p>
              </div>
              <div className="w-32 h-32 flex-shrink-0 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                <Activity className="text-primary w-10 h-10" />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Protocol Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="py-32 bg-white"
      >
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-black tracking-tight text-on-background mb-6">The Health Protocol</h2>
              <p className="text-secondary text-lg">Health intelligence requires rigorous scientific methodology. We don't just provide data; we engineer clinical advantage.</p>
            </div>
            <div className="h-0.5 bg-outline-variant flex-1 hidden md:block mx-12 mb-4 opacity-30"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {[
              { step: "01", title: "System Audit", desc: "An exhaustive review of current health information systems and policy gaps to identify optimization opportunities." },
              { step: "02", title: "Modeling Phase", desc: "Developing custom epidemiological and operational models that reflect the specific needs of your population." },
              { step: "03", title: "AI Integration", desc: "Deploying lean, ethical AI pilots to validate health outcomes and decision accuracy before full-scale adoption." },
              { step: "04", title: "Scaled Impact", desc: "Final implementation and continuous monitoring, ensuring a more intelligent, autonomous health ecosystem." }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                className="flex flex-col"
              >
                <div className="text-primary font-black text-6xl opacity-10 mb-4">{item.step}</div>
                <h4 className="text-xl font-bold mb-4">{item.title}</h4>
                <p className="text-secondary text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-24 px-8"
      >
        <div className="max-w-7xl mx-auto bg-on-background rounded-xl p-12 md:p-20 relative overflow-hidden">
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter">
              Ready to pioneer <span className="text-primary-fixed">health intelligence?</span>
            </h2>
            <p className="text-surface-container-highest text-xl mb-12 max-w-2xl opacity-80">
              Connect with our health consultants for a detailed feasibility study and strategic data audit today.
            </p>
            <div className="flex flex-wrap gap-6">
              <button className="bg-primary text-white px-12 py-5 rounded-full font-bold text-lg hover:bg-primary-container transition-all active:scale-95 shadow-lg shadow-primary/20">
                Schedule a Consultation
              </button>
              <button className="text-white border-b-2 border-white/30 hover:border-white transition-all py-2 font-bold uppercase tracking-widest text-sm">
                Download health brief
              </button>
            </div>
          </div>
          <div className="absolute right-0 top-0 w-1/3 h-full hidden lg:block opacity-20">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIpAljnTG-BtDdj0HuMdbegRU4H6W2gC9eMnCUe9lKGxccv5L5OixPebU0kEIxa76LLZ6Q_y4WrhfWCZe9wNo29SrYJldkGcwa1AICTogywZICDavE9hsTAn3-dUJW8SQbN8395yD04EDomjfP8cnFYrH9jyxKh5wd1YLxzCBzc8W0kpcAnXvLkYXWwxN4NRsvs1AzvwF1FQIJVs0prXg-eWhFu5z3DN5T-_XVAbAurdG3Zs9PszK1ZFMAzc_Zp7SlIWG3kWwKv_s"
              alt="Data patterns"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </motion.section>
    </div>
  );
}
