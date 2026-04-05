import { Link } from "react-router-dom";

export default function Footer() {
  const links = [
    { name: "Ethical Policy", path: "#" },
    { name: "Data Governance", path: "#" },
    { name: "Health Privacy", path: "#" },
    { name: "LinkedIn", path: "#" },
    { name: "Twitter", path: "#" },
  ];

  return (
    <footer className="bg-surface-container-lowest w-full py-12 px-8 border-t border-outline-variant/10">
      <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto gap-6">
        <div className="flex flex-col gap-1">
          <div className="text-lg font-black text-on-background uppercase tracking-tighter">
            Aethon Consult
          </div>
          <div className="font-sans text-[10px] uppercase tracking-widest text-secondary">
            © 2024 AETHON CONSULT. HEALTH INTELLIGENCE EXCELLENCE.
          </div>
        </div>
        
        <div className="flex flex-wrap justify-center gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.path}
              className="font-sans text-[10px] uppercase tracking-widest text-secondary hover:text-primary transition-all"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
