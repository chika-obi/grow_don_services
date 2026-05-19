import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronRight, 
  Mail, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  Leaf,
  Trophy, 
  Users, 
  Layers, 
  Droplets, 
  Settings, 
  Zap, 
  Factory,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  ArrowRight,
  Menu,
  X,
  FileText,
  BadgeCheck,
  MessageCircle,
  Briefcase,
  Globe2,
  Loader2,
  Quote,
  Award,
  Search,
  Filter,
  Download
} from "lucide-react";
import { useState, useEffect } from "react";
import { OperationalMap } from "./components/OperationalMap";

import { Hero } from "./components/Hero";
import { TeamSection } from "./components/TeamSection";

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Inventory", href: "#products" },
  { name: "Team", href: "#team" },
  { name: "Projects", href: "#projects" },
];

const PROJECTS = [
  {
    client: "Shell",
    title: "Downhole Stimulation Fluid Supply",
    location: "Offshore Bonga Field",
    year: "2024",
    impact: "Boosted well productivity by 22%",
    category: "Chemical Solutions"
  },
  {
    client: "TotalEnergies",
    title: "FPSO Akpo Tank Cleaning",
    location: "Offshore Deepwater",
    year: "2023",
    impact: "Zero LTI over 12,000 man-hours",
    category: "Industrial Services"
  },
  {
    client: "Seplat",
    title: "Completion Fluids Optimization",
    location: "Onshore Assets",
    year: "2024",
    impact: "15% Reduction in non-productive time",
    category: "Engineering"
  }
];

const AnimatedCounter = ({ value, label, suffix = "" }: { value: number, label: string, suffix?: string }) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="flex flex-col items-center">
      <div className="text-4xl md:text-5xl font-black text-brand-accent mb-2 tracking-tighter">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-tight text-center max-w-[120px]">
        {label}
      </div>
    </div>
  );
};

const ESG_INITIATIVES = [
  {
    category: "Environmental",
    title: "Eco-Chemical Formulation",
    desc: "Developing and supplying specialty chemicals with biodegradable components to minimize footprint in sensitive offshore environments.",
    icon: Leaf,
    color: "text-green-500",
    bg: "bg-green-500/10"
  },
  {
    category: "Social",
    title: "Indigenous Skill Transfer",
    desc: "Investing in the next generation of Nigerian engineers through structured mentorship and hands-on technical training programs.",
    icon: Users,
    color: "text-blue-500",
    bg: "bg-blue-500/10"
  },
  {
    category: "Governance",
    title: "Ethical Procurement",
    desc: "Operating with 100% transparency in our supply chain, ensuring all partners adhere to our rigorous anti-corruption policies.",
    icon: ShieldCheck,
    color: "text-slate-500",
    bg: "bg-slate-500/10"
  }
];

const SERVICES = [
  {
    title: "Chemical Solutions",
    icon: <Droplets className="w-6 h-6" />,
    items: [
      "Supply and application of commercial/production chemicals",
      "Drilling fluids and mud services (cleaning, filtration, mixing)",
      "Drilling Completion, Production, Stimulation Chemicals",
    ]
  },
  {
    title: "Industrial Services",
    icon: <Settings className="w-6 h-6" />,
    items: [
      "Industrial cleaning service (Vessel and Tank cleaning)",
      "Waste water treatment services / Remediation",
      "Solids Control Equipment and Services",
    ]
  },
  {
    title: "Engineering & Logistics",
    icon: <Factory className="w-6 h-6" />,
    items: [
      "Oilfield Equipment & Tanks Rentals Services",
      "Offshore Support and Engineering Services",
      "Brine Filtration Equipment and Services",
      "Supply of valves, pipes and fittings",
    ]
  }
];

const SECTORS = ["All Sectors", "Oil & Gas", "Mining", "Industrial", "Utility"];

interface Product {
  name: string;
  category: string;
  sector: string;
  description: string;
  specs: Record<string, string>;
  datasheet: string;
}

const PRODUCTS_DATA: Product[] = [
  {
    name: "Corrosion Inhibitor CI-500",
    category: "Production Chemicals",
    sector: "Oil & Gas",
    description: "Advanced film-forming inhibitor specifically designed for high CO2/H2S environments in offshore production systems.",
    specs: { "Specific Gravity": "0.92 - 0.98", "Flash Point": ">65°C", "pH (1%)": "5.5 - 7.0", "Appearance": "Amber Liquid" },
    datasheet: "#"
  },
  {
    name: "Scale Inhibitor SI-200",
    category: "Production Chemicals",
    sector: "Oil & Gas",
    description: "Phosphate-free aqueous scale inhibitor effective against calcium carbonate and sulfate scales in cooling systems and wells.",
    specs: { "Density": "1.15 g/cm³", "Solubility": "Water Soluble", "Stability": "Thermal stable up to 180°C" },
    datasheet: "#"
  },
  {
    name: "Frother F-90",
    category: "Mining Chemicals",
    sector: "Mining",
    description: "High-performance alcohol-based frother for sulfide ore flotation, providing stable froth and excellent selectivity.",
    specs: { "Purity": "≥98%", "Viscosity": "25 cPs", "Specific Gravity": "0.85" },
    datasheet: "#"
  },
  {
    name: "Industrial Degreaser DG-Ultra",
    category: "Cleaning Compounds",
    sector: "Industrial",
    description: "Biodegradable heavy-duty degreaser for engine room maintenance and industrial equipment cleaning.",
    specs: { "Biodegradability": "99.9%", "Concentration": "1:10 Dilution", "pH": "8.5" },
    datasheet: "#"
  },
  {
    name: "Biocide B-15",
    category: "Utility Chemicals",
    sector: "Utility",
    description: "Broad-spectrum oxidizing biocide for microbial control in industrial cooling towers and closed loops.",
    specs: { "Active Content": "15%", "Contact Time": "30 mins", "Storage": "Cool/Dry" },
    datasheet: "#"
  },
  {
    name: "Demulsifier DM-10",
    category: "Production Chemicals",
    sector: "Oil & Gas",
    description: "High-efficiency oil-soluble demulsifier for rapid water separation in heavy crude applications.",
    specs: { "Dose Rate": "10-50 ppm", "Interface": "Sharp", "Water Clarity": "High" },
    datasheet: "#"
  },
  {
    name: "Xanthate Collector X-5",
    category: "Mining Chemicals",
    sector: "Mining",
    description: "Primary collector for recovering gold, copper, and silver associated with pyrite and other sulfides.",
    specs: { "Form": "Pellets", "Active Matter": "90%", "Color": "Yellowish" },
    datasheet: "#"
  },
  {
    name: "Hydrate Inhibitor HI-80",
    category: "Flow Assurance",
    sector: "Oil & Gas",
    description: "Kinetic hydrate inhibitor for subsea pipelines preventing gas hydrate formation during production shutdowns.",
    specs: { "Subcooling Limit": "12°C", "Dosage": "0.5 - 1.5%", "Compatability": "Methanol/MEG" },
    datasheet: "#"
  }
];

const VALUES = [
  { name: "Trust", desc: "Building long-term client confidence." },
  { name: "Excellence", desc: "Unwavering commitment to quality." },
  { name: "Team Work", desc: "Collaborative success across all levels." },
  { name: "Ethics", desc: "Operating with integrity and transparency." },
  { name: "Safety", desc: "Prioritizing the wellbeing of our people." },
  { name: "Competence", desc: "Rooted in technical expertise." },
];

const TESTIMONIALS = [
  {
    name: "Olawale Benson",
    company: "Shell Nigeria",
    role: "Production Engineer",
    text: "Grow Dons has consistently delivered high-quality chemical solutions on time. Their technical expertise is unmatched in the region."
  },
  {
    name: "Emeka Okonkwo",
    company: "Total Energies",
    role: "Operational Manager",
    text: "The industrial cleaning services provided by this team saved us significant downtime during our last vessel maintenance."
  },
  {
    name: "Grace Adebayo",
    company: "Heirs Energies",
    role: "Procurement Lead",
    text: "Professional, reliable, and deeply knowledgeable. Their commitment to safety and quality is evident in every interaction."
  }
];

const PARTNERS = [
  "Shell", "TotalEnergies", "Chevron", "ExxonMobil", "NNPC", "Heirs Energies", "Seplat", "Oando"
];

const HSE_POLICIES = [
  {
    title: "Zero Harm Policy",
    desc: "Our primary objective is to eliminate all workplace injuries and illnesses through rigorous risk assessment.",
    icon: ShieldCheck
  },
  {
    title: "Environmental Stewardship",
    desc: "We utilize eco-friendly chemical compositions and strictly adhere to waste management protocols.",
    icon: Leaf
  },
  {
    title: "Technical Compliance",
    desc: "Fully compliant with DPR (NUPRC) regulations and international safety standards (ISO).",
    icon: BadgeCheck
  }
];

const WHY_CHOOSE_US = [
  {
    title: "Deep Technical Expertise",
    desc: "Our team consists of industry veterans with decades of collective experience in specialty chemicals and oilfield engineering.",
    icon: Settings
  },
  {
    title: "Indigenous Agility",
    desc: "As a 100% Nigerian company, we provide rapid response times and deep local insights that international competitors cannot match.",
    icon: Zap
  },
  {
    title: "Global Quality Standards",
    desc: "We bridge the gap between local execution and global excellence, maintaining strict ISO 9001:2015 compliance.",
    icon: Globe2
  },
  {
    title: "Unwavering HSE Focus",
    desc: "Zero incidents is our baseline. We operate with a 'Safety First' mindset in the most challenging industrial environments.",
    icon: ShieldCheck
  }
];

const TEAM = [
  {
    role: "Technical Operations Director",
    focus: "Chemical Engineering & Field Ops",
    experience: "20+ Years"
  },
  {
    role: "Head of Industrial Services",
    focus: "Vessel Cleaning & Tank Maint.",
    experience: "15+ Years"
  },
  {
    role: "HSE & Compliance Lead",
    focus: "ISO Standards & Field Safety",
    experience: "12+ Years"
  }
];

const INSIGHTS = [
  {
    date: "May 12, 2024",
    title: "Optimizing Stimulation Fluids for Niger Delta Wells",
    category: "Technical Report",
    readTime: "8 min read"
  },
  {
    date: "April 28, 2024",
    title: "The Future of Offshore Tank Cleaning: Automated vs Manual",
    category: "Industry News",
    readTime: "5 min read"
  },
  {
    date: "March 15, 2024",
    title: "Understanding ISO 9001:2015 in Specialized Logistics",
    category: "Compliance",
    readTime: "10 min read"
  }
];

const Logo = ({ className = "", textVisible = true, light = false }: { className?: string, textVisible?: boolean, light?: boolean }) => {
  const blueColor = light ? "#60a5fa" : "#1d4ed8";
  const grayColor = light ? "#94a3b8" : "#334155";
  const iconColor = light ? "#ffffff" : "#1e293b";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative flex-shrink-0 w-12 h-8 md:w-16 md:h-10">
        <svg viewBox="0 0 120 70" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Blue 'C' Section */}
          <path 
            d="M52 15 C30 15 15 25 15 35 C15 45 30 55 52 55 V47 C38 47 24 42 24 35 C24 28 38 23 52 23 V15 Z" 
            fill={blueColor} 
          />
          {/* Gray 'D' Section */}
          <path 
            d="M68 15 V55 H85 C107 55 115 45 115 35 C115 25 107 15 85 15 H68 Z M76 23 H85 C100 23 107 28 107 35 C107 42 100 47 85 47 H76 V23 Z" 
            fill={grayColor} 
          />
          
          {/* Valve Icon in the middle (between C and D) */}
          <g transform="translate(60, 35) scale(0.8)">
            {/* Valve stem */}
            <rect x="-1" y="-12" width="2" height="10" fill={iconColor} />
            {/* Handwheel */}
            <circle cx="0" cy="-14" r="5" stroke={iconColor} strokeWidth="1.5" fill="none" />
            <rect x="-4" y="-14.5" width="8" height="1" rx="0.5" fill={iconColor} />
            {/* Valve body/body parts */}
            <path 
              d="M-10 -3 L0 -1 L10 -3 L10 3 L0 1 L-10 3 Z" 
              fill={iconColor} 
            />
            {/* Flanges */}
            <rect x="-12" y="-5" width="2" height="10" rx="0.5" fill={iconColor} />
            <rect x="10" y="-5" width="2" height="10" rx="0.5" fill={iconColor} />
          </g>
        </svg>
      </div>
      {textVisible && (
        <div className="flex flex-col">
          <div className="flex gap-1.5 items-baseline">
            <span className={`font-display font-black text-lg md:text-2xl tracking-tighter leading-none ${light ? "text-white" : "text-[#1d4ed8]"}`}>GROW</span>
            <span className={`font-display font-black text-lg md:text-2xl tracking-tighter leading-none ${light ? "text-slate-300" : "text-[#334155]"}`}>DONS</span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <div className={`h-[1px] flex-grow ${light ? "bg-white/20" : "bg-slate-200"}`} />
            <span className={`text-[10px] font-bold tracking-[0.4em] uppercase ${light ? "text-slate-400" : "text-slate-500"}`}>Services</span>
            <div className={`h-[1px] flex-grow ${light ? "bg-white/20" : "bg-slate-200"}`} />
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isCatalogLoading, setIsCatalogLoading] = useState(false);
  const [activeSector, setActiveSector] = useState("All Sectors");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<{ type: 'success' | 'error', msg: string } | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    industry: "Oil & Gas",
    email: "",
    message: ""
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setFormStatus(null);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setFormStatus({ type: 'success', msg: "Thank you! Your message has been sent successfully." });
      setFormData({ name: "", industry: "Oil & Gas", email: "", message: "" });
    }, 1500);
  };

  const handleCatalogRequest = () => {
    setIsCatalogLoading(true);
    setTimeout(() => {
      setIsCatalogLoading(false);
      alert("Product catalog request received. We will contact you shortly!");
    }, 2000);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <div className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
        scrolled 
          ? "bg-white/95 backdrop-blur-md shadow-lg py-3" 
          : "bg-transparent py-4 md:py-8"
      }`}>
        <div className="container mx-auto px-6">
          <nav className="flex justify-between items-center">
            <Logo light={!scrolled} className={`${scrolled ? "scale-90" : "scale-100"} origin-left transition-transform duration-500`} />

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-10">
              <div className="flex items-center gap-8">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${
                      scrolled ? "text-slate-600 hover:text-brand-primary" : "text-white/80 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
              <a 
                href="#contact"
                className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl active:scale-95 ${
                  scrolled 
                    ? "bg-brand-primary text-white shadow-brand-primary/20 hover:bg-brand-secondary" 
                    : "bg-brand-accent text-brand-primary shadow-brand-accent/20 hover:bg-white"
                }`}
              >
                Consultation
              </a>
            </div>

            {/* Mobile Toggle */}
            <button 
              className={`lg:hidden p-2 rounded-xl transition-colors ${scrolled ? "text-slate-900 bg-slate-100" : "text-white bg-white/10"}`} 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </nav>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="lg:hidden overflow-hidden bg-white border-b shadow-xl px-6 pb-6"
            >
              <div className="flex flex-col gap-1 pt-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="py-3 px-4 rounded-xl text-lg font-bold text-slate-800 hover:bg-slate-50 active:bg-slate-100 transition-colors flex items-center justify-between group"
                  >
                    {link.name}
                    <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-brand-primary transition-colors" />
                  </a>
                ))}
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <a 
                    href="#contact"
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full bg-brand-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-brand-primary/20 active:scale-[0.98] transition-all"
                  >
                    <Mail className="w-5 h-5" />
                    Get a Quote
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Schema.org Markup */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Grow Dons Services Limited",
          "description": "Premium industrial chemical solutions and engineering services in Nigeria.",
          "url": "https://growdons.com",
          "logo": "https://growdons.com/logo.svg",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Plot 24, Industrial Estate",
            "addressLocality": "Lagos",
            "addressRegion": "Lagos State",
            "postalCode": "100001",
            "addressCountry": "NG"
          },
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+234-803-463-8006",
            "contactType": "customer service"
          },
          "areaServed": "Nigeria"
        })}
      </script>

      {/* Hero Section */}
      <Hero />

      {/* Stats / Attributes */}
      <section className="bg-brand-primary py-8 md:py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center child:flex child:flex-col child:justify-center">
            {[
              { label: "Competitive Pricing", value: "Best Value" },
              { label: "Safety First", value: "100% Secure" },
              { label: "Timely Delivery", value: "Global Standard" },
              { label: "Customer Satisfaction", value: "Top Rated" }
            ].map((stat, i) => (
              <div key={i} className="text-white">
                <p className="text-brand-accent font-black text-lg md:text-2xl mb-1 tracking-tight">{stat.value}</p>
                <p className="text-slate-400 text-[10px] md:text-xs uppercase tracking-widest font-bold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Partners */}
      <section className="py-12 bg-white border-y border-slate-100">
        <div className="container mx-auto px-6">
          <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em] mb-10">Trusted Technical Partners & Clients</p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
            {PARTNERS.map((p) => (
              <div key={p} className="flex items-center gap-2">
                <div className="w-8 h-8 bg-slate-200 rounded-lg" />
                <span className="font-display font-black text-xl tracking-tighter text-slate-900">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-12 md:mb-20">
            <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-[0.3em] mb-4">About the Company</h2>
            <p className="text-2xl sm:text-3xl md:text-5xl font-bold text-slate-900 mb-8 italic leading-tight">
              "Fostering growth through indigenous excellence and global standards."
            </p>
            <div className="w-24 h-1 bg-brand-accent mx-auto mb-8" />
          </div>

          <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center mb-16 md:mb-24">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4 md:space-y-6 text-center lg:text-left"
            >
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900">Our Heritage & History</h3>
              <p className="text-base md:text-lg text-slate-600 leading-relaxed">
                Grow Dons Services Limited was incorporated as a 100% indigenous Nigerian entity with a bold mandate: to bridge the gap between local operational needs and international technical standards. From our early beginnings, we recognized that the Nigerian energy landscape required more than just suppliers—it needed partners with deep local roots and a global vision.
              </p>
              <p className="text-base md:text-lg text-slate-600 leading-relaxed font-light">
                Over the years, we have evolved from a specialized chemical provider into a holistic technical services powerhouse. Our journey is defined by resilient growth, strategic technical partnerships, and an unwavering commitment to the "Nigerian Dream" of specialized industrial independence.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative p-7 md:p-10 bg-slate-50 rounded-[2.5rem] md:rounded-[3rem] border border-slate-100 shadow-2xl overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-primary to-brand-accent" />
              <div className="flex items-center gap-5 md:gap-6 mb-8 mt-4">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-brand-primary rounded-2xl flex items-center justify-center text-brand-accent transform group-hover:rotate-6 transition-transform">
                  <Globe2 className="w-7 h-7 md:w-8 md:h-8" />
                </div>
                <div>
                  <h4 className="text-lg md:text-xl font-bold">Local Content Impact</h4>
                  <p className="text-[10px] md:text-sm font-bold text-brand-secondary uppercase tracking-widest">NOGICD Act Compliance</p>
                </div>
              </div>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-6">
                Our operations serve as a catalyst for national development. By prioritizing the employment and training of Nigerian professionals, we ensure that the wealth of technical knowledge remains within our borders.
              </p>
              <div className="space-y-4">
                {[
                  "100% Nigerian Ownership & Management",
                  "Investment in local infrastructure and logistics",
                  "Skill transfer programs for indigenous engineers",
                  "Strategic sourcing from local manufacturing nodes"
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-center">
                    <BadgeCheck className="w-5 h-5 text-brand-secondary shrink-0" />
                    <span className="text-sm font-semibold text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 md:p-12 rounded-[2rem] md:rounded-[2.5rem] bg-slate-50 border border-slate-100 shadow-sm relative overflow-hidden"
            >
              <div className="absolute top-[-20%] left-[-10%] w-40 h-40 bg-brand-secondary/5 rounded-full blur-3xl" />
              <div className="w-12 h-12 md:w-14 md:h-14 bg-brand-secondary/10 rounded-2xl flex items-center justify-center mb-8 relative z-10">
                <Trophy className="w-6 h-6 md:w-7 md:h-7 text-brand-secondary" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 relative z-10">Our Vision</h3>
              <p className="text-slate-600 text-base md:text-lg leading-relaxed relative z-10">
                To be the most trusted and innovative indigenous technical chemical company, recognized globally for excellence in safety, sustainability, and operational value creation for customers and communities.
              </p>
            </motion.div>
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 md:p-12 rounded-[2rem] md:rounded-[2.5rem] bg-brand-primary text-white shadow-2xl shadow-brand-primary/20 relative overflow-hidden"
            >
              <div className="absolute bottom-[-10%] right-[-10%] w-40 h-40 bg-white/5 rounded-full blur-3xl" />
              <div className="w-12 h-12 md:w-14 md:h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-8 relative z-10">
                <Briefcase className="w-6 h-6 md:w-7 md:h-7 text-brand-accent" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 relative z-10">Our Mission</h3>
              <p className="text-slate-300 text-base md:text-lg leading-relaxed relative z-10 font-light">
                To deliver innovative, safe, and sustainable chemical products and services committed to operational excellence, environmental responsibility, and continuous technical improvement through human capital development and strategic partnerships.
              </p>
            </motion.div>
          </div>

          <div className="mt-20 p-10 bg-slate-900 rounded-[3rem] text-center text-white relative overflow-hidden">
             <div className="absolute inset-0 opacity-10 industrial-grid" />
             <div className="relative z-10 max-w-3xl mx-auto px-4">
                <h4 className="text-2xl font-bold mb-4">Driving the Nigerian Economy</h4>
                <p className="text-slate-400 leading-relaxed font-light">
                  Grow Dons Services is more than a service provider; we are a stakeholder in the Nigerian success story. Our commitment to the local economy is reflected in our domestic investments, tax contributions, and our role in ensuring energy security for the nation.
                </p>
             </div>
          </div>
        </div>
      </section>

      {/* Why Choose Grow Dons */}
      <section className="py-20 md:py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] industrial-grid pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-[0.3em] mb-4">The Differentiator</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">Why Industry Leaders Choose <span className="text-brand-primary">Grow Dons</span></h3>
            </div>
            <p className="text-slate-500 max-w-sm mb-2 font-medium text-sm md:text-base">
              We define our success by the operational efficiency and safety of our partners.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {WHY_CHOOSE_US.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group"
              >
                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-primary transition-colors">
                  <item.icon className="w-6 h-6 text-brand-secondary group-hover:text-brand-accent transition-colors" />
                </div>
                <h4 className="text-xl font-bold mb-4 text-slate-900">{item.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 flex flex-wrap justify-center gap-10 opacity-60">
             <div className="flex items-center gap-3">
                <Trophy className="w-5 h-5 text-brand-secondary" />
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Excellence Driven</span>
             </div>
             <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-brand-secondary" />
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Partner Focused</span>
             </div>
             <div className="flex items-center gap-3">
                <BadgeCheck className="w-5 h-5 text-brand-secondary" />
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500">ISO Certified</span>
             </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full industrial-grid opacity-[0.05]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="mb-12 md:mb-16">
            <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-[0.3em] mb-4">Our Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">Seamless Quality Services</h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {SERVICES.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-8 rounded-3xl border-t-4 border-t-brand-secondary group hover:shadow-xl transition-all duration-500"
              >
                <div className="w-14 h-14 bg-brand-primary rounded-2xl flex items-center justify-center mb-8 text-brand-accent group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold mb-6">{service.title}</h4>
                <ul className="space-y-4">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm text-slate-600 leading-relaxed">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-secondary flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 p-8 rounded-3xl bg-white border border-slate-200">
            <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Layers className="w-5 h-5 text-brand-secondary" /> Additional Offerings
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {["Workshop Consumables", "Valves, Pipes & Fittings", "Structural Stells", "Logistics Support"].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <BadgeCheck className="w-5 h-5 text-brand-secondary" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-10 flex justify-center">
              <a 
                href="#contact" 
                className="group flex items-center gap-2 px-8 py-4 bg-brand-secondary text-white rounded-xl font-bold hover:bg-brand-secondary/90 transition-all hover:translate-y-[-2px] shadow-lg shadow-brand-secondary/20"
              >
                Contact Us for Specific Needs
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Operational Map Integration */}
          <div className="mt-24">
             <div className="max-w-2xl mb-12">
                <h3 className="text-3xl font-bold mb-4">Strategic Operational Reach</h3>
                <p className="text-slate-600">Explore our localized technical hubs and service nodes across Nigeria's oil & gas belts.</p>
             </div>
             <OperationalMap />
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] industrial-grid pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-[0.3em] mb-4">Product Inventory</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Technical Chemical Solutions</h3>
            <p className="text-slate-600 text-lg leading-relaxed font-light">
              Explore our comprehensive range of specialty chemical formulations across major industrial sectors.
            </p>
          </div>

          {/* Search and Filter UI */}
          <div className="max-w-6xl mx-auto mb-12">
            <div className="flex flex-col md:flex-row gap-6 items-center justify-between p-6 bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/60 border border-slate-100">
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl mr-2">
                  <Filter className="w-4 h-4 text-brand-secondary" />
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Sector:</span>
                </div>
                {SECTORS.map((sector) => (
                  <button
                    key={sector}
                    onClick={() => setActiveSector(sector)}
                    className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                      activeSector === sector 
                        ? "bg-brand-primary text-white shadow-lg shadow-brand-primary/20" 
                        : "text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    {sector}
                  </button>
                ))}
              </div>
              <div className="relative w-full md:w-72">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                <input 
                  type="text" 
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent transition-all"
                />
              </div>
            </div>
          </div>

          {/* Catalog Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatePresence mode="popLayout">
              {PRODUCTS_DATA
                .filter(p => (activeSector === "All Sectors" || p.sector === activeSector) && 
                            (p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             p.category.toLowerCase().includes(searchQuery.toLowerCase())))
                .map((product, i) => (
                  <motion.div
                    layout
                    key={product.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="group bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col h-full relative overflow-hidden"
                  >
                    <div className="flex items-start justify-between mb-6">
                      <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-brand-primary transition-colors duration-300">
                        <Droplets className="w-6 h-6 text-brand-secondary group-hover:text-brand-accent transition-colors duration-300" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-300 bg-slate-50 px-3 py-1 rounded-lg">
                        {product.sector}
                      </span>
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2 leading-tight group-hover:text-brand-primary transition-colors">{product.name}</h4>
                    <p className="text-xs font-bold text-brand-secondary uppercase tracking-widest mb-4 italic opacity-70">{product.category}</p>
                    <p className="text-sm text-slate-500 leading-relaxed mb-8 grow line-clamp-3">
                      {product.description}
                    </p>
                    <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                      <button 
                        onClick={() => setSelectedProduct(product)}
                        className="text-[10px] font-black uppercase tracking-widest text-brand-primary hover:text-brand-secondary flex items-center gap-2 transition-colors border-b-2 border-transparent hover:border-brand-accent pb-1"
                      >
                         Technical Specs <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
            </AnimatePresence>
          </div>

          <div className="mt-20 p-10 bg-slate-900 rounded-[3rem] text-center text-white relative overflow-hidden">
             <div className="absolute inset-0 opacity-10 industrial-grid" />
             <div className="relative z-10 max-w-3xl mx-auto px-4">
                <h4 className="text-2xl font-bold mb-4">Request Complete Product Catalog</h4>
                <p className="text-slate-400 leading-relaxed font-light mb-8 italic">
                  Don't see a specific formulation? We specialize in custom chemical engineering to meet your unique operational requirements.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                   <button 
                     disabled={isCatalogLoading}
                     onClick={handleCatalogRequest}
                     className="px-8 py-4 bg-brand-primary text-white rounded-xl font-black uppercase tracking-widest text-xs hover:bg-brand-secondary transition-all shadow-xl shadow-brand-primary/20 flex items-center justify-center gap-3 active:scale-95"
                   >
                      {isCatalogLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />}
                      {isCatalogLoading ? "Generating..." : "Download Full PDF Catalog"}
                   </button>
                   <a 
                     href="#contact"
                     className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/10 text-white rounded-xl font-black uppercase tracking-widest text-xs hover:bg-white/20 transition-all flex items-center justify-center gap-3"
                   >
                      <MessageCircle className="w-4 h-4" />
                      Product Consultation
                   </a>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="bg-white w-full max-w-3xl rounded-[3rem] shadow-2xl relative z-10 overflow-hidden"
            >
              <div className="h-2 bg-brand-primary" />
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-8 right-8 p-3 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-all group"
              >
                <X className="w-6 h-6 text-slate-400 group-hover:text-brand-primary transition-colors" />
              </button>

              <div className="p-10 md:p-14">
                <div className="flex flex-col md:flex-row gap-10">
                  <div className="shrink-0">
                    <div className="w-24 h-24 bg-slate-50 rounded-[2rem] flex items-center justify-center border border-slate-100 mb-6">
                      <Droplets className="w-12 h-12 text-brand-primary" />
                    </div>
                    <div className="space-y-2">
                       <span className="block text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">{selectedProduct.sector}</span>
                       <div className="px-4 py-1.5 bg-brand-accent/10 rounded-full text-center">
                          <span className="text-[10px] font-black uppercase tracking-widest text-brand-secondary lowercase">{selectedProduct.category}</span>
                       </div>
                    </div>
                  </div>
                  <div className="grow">
                    <h3 className="text-3xl font-bold text-slate-900 mb-4">{selectedProduct.name}</h3>
                    <p className="text-slate-600 leading-relaxed mb-10 text-lg font-light italic">
                       "{selectedProduct.description}"
                    </p>
                    
                    <div className="mb-10">
                      <h5 className="text-[10px] font-black uppercase tracking-widest text-brand-secondary mb-6 flex items-center gap-3">
                         <div className="h-0.5 w-6 bg-brand-accent rounded-full" />
                         Technical Specifications
                      </h5>
                      <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                        {Object.entries(selectedProduct.specs).map(([key, val]) => (
                          <div key={key} className="flex flex-col">
                             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{key}</span>
                             <span className="text-sm font-bold text-slate-800">{val}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-slate-100">
                       <button className="flex-grow bg-slate-900 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-brand-primary transition-all flex items-center justify-center gap-3 shadow-xl">
                          <Download className="w-4 h-4" />
                          Download TDS (PDF)
                       </button>
                       <a 
                         href="#contact"
                         onClick={() => setSelectedProduct(null)}
                         className="flex-grow bg-slate-50 text-slate-900 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-slate-100 transition-all text-center flex items-center justify-center gap-3"
                       >
                          <Mail className="w-4 h-4" />
                          Quote Request
                       </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Values */}
      <section id="values" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {VALUES.map((val, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                whileHover={{ y: -8 }}
                className="text-center group transition-all duration-300"
              >
                <div className="w-14 h-14 mx-auto mb-6 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-brand-primary group-hover:shadow-[0_10px_30px_rgba(29,78,216,0.2)] transition-all duration-300">
                  <BadgeCheck className="w-6 h-6 text-brand-secondary group-hover:text-brand-accent group-hover:scale-110 transition-all duration-300" />
                </div>
                <h5 className="font-bold text-slate-900 mb-2">{val.name}</h5>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black opacity-60">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-[0.3em] mb-4">Testimonials</h2>
            <h3 className="text-4xl font-bold text-slate-900">What Our Partners Say</h3>
          </div>

          <div className="relative max-w-5xl mx-auto">
            <div className="flex gap-6 overflow-x-auto pb-12 snap-x no-scrollbar">
              {TESTIMONIALS.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="min-w-[320px] md:min-w-[400px] bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 snap-center relative"
                >
                  <Quote className="absolute top-10 right-10 w-12 h-12 text-slate-100 -scale-x-100" />
                  <p className="text-lg text-slate-600 mb-10 leading-relaxed italic relative z-10">"{t.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-brand-primary rounded-2xl flex items-center justify-center text-brand-accent font-black text-xl">
                      {t.name[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{t.name}</h4>
                      <p className="text-xs text-brand-secondary font-bold uppercase tracking-widest">{t.role}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{t.company}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HSE Policy Section */}
      <section id="hse" className="py-20 md:py-32 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-primary/5 -skew-x-12 translate-x-1/2" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
            <div className="text-center lg:text-left">
              <h2 className="text-sm font-bold text-brand-accent uppercase tracking-[0.3em] mb-4">Safety & Compliance</h2>
              <h3 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">Our Commitment to Health, Safety, and Environment</h3>
              <p className="text-slate-400 text-base md:text-lg mb-10 leading-relaxed font-light mx-auto lg:mx-0 max-w-xl">
                At Grow Dons, safety isn't just a protocol—it's our fundamental operation style. We maintain the highest HSE standards to protect our personnel, our clients' assets, and the local ecosystems.
              </p>
              <div className="grid gap-4 md:gap-6 text-left">
                {HSE_POLICIES.map((policy, i) => (
                  <div key={i} className="flex gap-5 md:gap-6 p-5 md:p-6 bg-white/5 rounded-2xl md:rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-brand-primary/20 flex items-center justify-center shrink-0">
                      <policy.icon className="w-6 h-6 text-brand-accent" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-1">{policy.title}</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">{policy.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative group">
              <div className="aspect-square bg-slate-800 rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-16 border border-white/5 flex flex-col justify-center shadow-2xl transition-all duration-500 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-brand-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-3xl pointer-events-none" />
                <div className="mb-8 md:mb-10 text-center relative z-10">
                   <Award className="w-16 h-16 md:w-24 md:h-24 text-brand-accent mx-auto mb-6 opacity-40 group-hover:opacity-80 transition-opacity" />
                   <h4 className="text-3xl md:text-4xl font-black mb-2">100% Compliance</h4>
                   <p className="text-slate-500 uppercase tracking-widest text-[10px] md:text-xs font-black">NUPRC (DPR) Certified Category A</p>
                </div>
                <div className="space-y-4 relative z-10">
                  <div className="flex justify-between items-center p-4 md:p-5 bg-white/5 rounded-xl md:rounded-2xl border border-white/5">
                    <span className="text-[10px] md:text-sm text-slate-300 font-bold uppercase tracking-widest">TRIR Rating</span>
                    <span className="text-brand-accent text-xl md:text-2xl font-black">0.00</span>
                  </div>
                  <div className="flex justify-between items-center p-4 md:p-5 bg-white/5 rounded-xl md:rounded-2xl border border-white/5">
                    <span className="text-[10px] md:text-sm text-slate-300 font-bold uppercase tracking-widest">LTI Free Hours</span>
                    <span className="text-brand-accent text-xl md:text-2xl font-black">500,000+</span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-2 md:-bottom-8 md:-right-8 p-6 md:p-10 bg-brand-primary rounded-[2rem] md:rounded-[2.5rem] shadow-2xl border-4 border-slate-900 group-hover:scale-110 transition-transform">
                 <p className="text-4xl md:text-6xl font-black text-brand-accent leading-none">0</p>
                 <p className="text-[10px] md:text-xs uppercase font-black tracking-widest mt-3 leading-tight opacity-80 whitespace-nowrap">Harm Incidents<br/>Since Inception</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ESG & Sustainability Section */}
      <section id="sustainability" className="py-20 md:py-32 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-12 md:mb-20 text-center md:text-left">
            <h2 className="text-sm font-bold text-green-600 uppercase tracking-[0.3em] mb-4">ESG & Sustainability</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">Building a Resilient Future</h3>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed">
              Our approach to sustainability is integrated into every aspect of our business. From reducing environmental impact in offshore operations to fostering indigenous community growth, we are committed to shared value creation.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {ESG_INITIATIVES.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 md:p-10 rounded-[2.5rem] border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-2xl transition-all duration-500 group flex flex-col"
              >
                <div className={`w-14 h-14 ${item.bg} rounded-2xl md:rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                  <item.icon className={`w-7 h-7 ${item.color}`} />
                </div>
                <span className={`text-[10px] font-black uppercase tracking-widest ${item.color} mb-3 block opacity-80 italic`}>{item.category}</span>
                <h4 className="text-xl md:text-2xl font-bold mb-4 text-slate-900">{item.title}</h4>
                <p className="text-slate-500 text-sm md:text-base leading-relaxed grow">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 md:mt-24 grid lg:grid-cols-2 gap-8 md:gap-10">
            <div className="bg-green-50 p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] border border-green-100 flex flex-col md:flex-row gap-8 items-center shadow-sm">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-[2rem] flex items-center justify-center shrink-0 shadow-xl shadow-green-900/5 rotate-3">
                <Leaf className="w-10 h-10 text-green-600" />
              </div>
              <div className="text-center md:text-left grow">
                <h4 className="text-xl font-bold text-green-900 mb-2">Sustainable Operations Goal</h4>
                <p className="text-green-800/70 text-sm leading-relaxed mb-6 font-medium">
                  We are targeting a 30% reduction in single-use plastic containers by 2027 through our "Circular Drum Initiative".
                </p>
                <div className="h-2.5 w-full bg-green-200 rounded-full overflow-hidden mb-2">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "45%" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-green-600"
                  />
                </div>
                <p className="text-[10px] font-bold text-green-600 uppercase tracking-widest text-right">45% Progress to Date</p>
              </div>
            </div>

            <div className="bg-slate-950 p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] text-white flex flex-col md:flex-row gap-8 items-center relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 opacity-10 industrial-grid" />
              <div className="w-20 h-20 md:w-24 md:h-24 bg-white/10 rounded-[2rem] flex items-center justify-center shrink-0 border border-white/10 relative z-10 -rotate-3">
                <Globe2 className="w-10 h-10 text-brand-accent" />
              </div>
              <div className="relative z-10 text-center md:text-left">
                <h4 className="text-xl font-bold mb-3">Net Zero Alignment</h4>
                <p className="text-slate-400 text-sm leading-relaxed font-light">
                  Supporting our partners in their journey to Net Zero by providing carbon-optimized chemical solutions and stimulation fluids.
                </p>
                <button className="mt-8 text-[10px] font-black text-brand-accent uppercase tracking-widest hover:text-white transition-colors flex items-center gap-3 justify-center md:justify-start group">
                  View Roadmap <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies / Projects */}
      <section id="projects" className="py-20 md:py-32 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none industrial-grid" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="text-sm font-bold text-brand-accent uppercase tracking-[0.3em] mb-4">Field Execution</h2>
              <h3 className="text-3xl md:text-5xl font-bold leading-tight">Proven Technical Success</h3>
            </div>
            <div className="hidden lg:flex gap-12 border-l border-white/10 pl-12 py-2">
              <AnimatedCounter value={500} suffix="K+" label="LTI Free Hours" />
              <AnimatedCounter value={100} suffix="%" label="Project Completion" />
              <AnimatedCounter value={12} suffix="" label="Technical Hubs" />
            </div>
            {/* Mobile Stats Summary */}
            <div className="flex flex-wrap lg:hidden gap-6 mt-2">
              <div className="bg-white/5 px-4 py-2 rounded-xl border border-white/10">
                <span className="block text-xl font-black text-brand-accent">500K+</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">LTI Free</span>
              </div>
              <div className="bg-white/5 px-4 py-2 rounded-xl border border-white/10">
                <span className="block text-xl font-black text-brand-accent">100%</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Execution</span>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-all p-8 md:p-10 flex flex-col h-full shadow-2xl shadow-black/20"
              >
                <div className="text-[10px] font-black uppercase tracking-widest text-brand-accent mb-6 block px-3 py-1 rounded bg-brand-accent/10 w-fit">
                   {project.category}
                </div>
                <h4 className="text-2xl font-bold mb-3 group-hover:text-brand-accent transition-colors leading-tight">{project.title}</h4>
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-6">
                  <MapPin className="w-4 h-4" /> {project.location} • {project.year}
                </div>
                <div className="mt-auto pt-8 border-t border-white/5">
                   <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">Impact Delivered</p>
                   <p className="text-lg font-bold text-white mb-8 italic leading-relaxed">"{project.impact}"</p>
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-brand-accent font-black text-xs border border-white/10">
                        {project.client[0]}
                      </div>
                      <span className="text-sm font-bold opacity-60 uppercase tracking-widest">{project.client} Partnership</span>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 md:mt-24 flex flex-col lg:flex-row items-center justify-between p-8 md:p-12 bg-brand-primary rounded-[2.5rem] md:rounded-[3rem] shadow-2xl shadow-brand-primary/20 gap-10">
             <div className="flex items-center gap-6 text-center lg:text-left flex-col lg:flex-row">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white/10 rounded-2xl flex items-center justify-center text-brand-accent shrink-0">
                   <FileText className="w-8 h-8 md:w-10 md:h-10" />
                </div>
                <div>
                   <h4 className="text-xl md:text-2xl font-bold">In-Depth Capability Statement</h4>
                   <p className="text-slate-300 text-sm md:text-base">Download our full technical project portfolio and equipment list.</p>
                </div>
             </div>
             <button className="w-full lg:w-auto bg-brand-accent text-brand-primary px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white transition-all shadow-xl active:scale-95">
                Download PDF Portfolio
             </button>
          </div>
        </div>
      </section>

      {/* Team & Management Section */}
      <section id="team" className="py-20 md:py-32 bg-slate-50 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mb-12 md:mb-20">
            <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-[0.3em] mb-4">Leadership</h2>
            <h3 className="text-3xl md:text-5xl font-bold mb-8 text-slate-900 leading-tight">Strategic Professional Expertise</h3>
            <p className="text-slate-600 leading-relaxed max-w-xl text-base md:text-lg italic">
              "Our leadership team brings decades of cumulative experience from major IOCs and technical service giants, ensuring Grow Dons operates at the peak of industry standards."
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {TEAM.map((member, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative group bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-6 opacity-[0.03] scale-150 rotate-12 group-hover:opacity-[0.08] transition-opacity">
                  <Users className="w-24 h-24 text-brand-primary" />
                </div>
                <div className="w-16 h-1.5 bg-brand-accent mb-8 group-hover:w-24 transition-all duration-500 rounded-full" />
                <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">{member.role}</h4>
                <p className="text-brand-secondary text-[10px] font-black uppercase tracking-[0.15em] mb-8 italic">{member.focus}</p>
                <div className="flex items-center gap-3 text-slate-500 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center">
                    <Trophy className="w-4 h-4 text-brand-accent" />
                  </div>
                  <span className="font-bold">{member.experience} Experience</span>
                </div>
                
                <div className="mt-10 pt-10 border-t border-slate-50 flex items-center justify-between">
                   <div className="flex gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 hover:text-brand-primary transition-all cursor-pointer">
                         <Globe2 className="w-4 h-4" />
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 hover:text-brand-primary transition-all cursor-pointer">
                         <Mail className="w-4 h-4" />
                      </div>
                   </div>
                   <ArrowRight className="w-6 h-6 text-slate-200 group-hover:text-brand-primary group-hover:translate-x-1 transition-all" />
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 md:mt-24 p-8 md:p-12 bg-slate-900 text-white rounded-[2.5rem] md:rounded-[3.5rem] relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10">
             <div className="absolute inset-0 opacity-10 industrial-grid" />
             <div className="relative z-10 text-center md:text-left">
                <h4 className="text-2xl md:text-3xl font-bold mb-3">Join Our Technical Team</h4>
                <p className="text-slate-400 text-sm md:text-base max-w-sm">We are always looking for indigenous talent in engineering and chemical science.</p>
             </div>
             <button className="w-full md:w-auto relative z-10 px-10 py-5 bg-white text-brand-primary rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-brand-accent transition-all active:scale-95 shadow-xl">
                View Career Openings
             </button>
          </div>
        </div>
      </section>

      {/* News & Insights */}
      <section id="insights" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-8">
            <div className="max-w-xl text-center md:text-left">
              <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-[0.3em] mb-4">Knowledge Hub</h2>
              <h3 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight">Technical Insights & Reports</h3>
            </div>
            <button className="group flex items-center justify-center gap-2 text-brand-secondary font-black uppercase tracking-widest text-[10px] hover:text-brand-primary transition-all">
               Explore all Insights <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {INSIGHTS.map((post, i) => (
              <motion.article 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer flex flex-col h-full"
              >
                <div className="aspect-[16/10] bg-slate-100 rounded-[2.5rem] mb-8 overflow-hidden relative shadow-sm group-hover:shadow-xl transition-all duration-500">
                   <div className="absolute inset-0 bg-slate-900 opacity-5 group-hover:opacity-10 transition-opacity" />
                   <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-500">
                      <div className="bg-white p-5 rounded-[2rem] shadow-2xl">
                         <FileText className="w-8 h-8 text-brand-primary" />
                      </div>
                   </div>
                   <div className="absolute top-6 left-6 flex gap-2">
                      <span className="px-4 py-1.5 bg-white/95 backdrop-blur-sm rounded-xl text-[10px] font-black uppercase tracking-widest text-brand-primary shadow-sm border border-brand-primary/10">
                         {post.category}
                      </span>
                   </div>
                </div>
                <div className="px-2 flex flex-col grow">
                   <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
                      <span>{post.date}</span>
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-accent/40" />
                      <span>{post.readTime}</span>
                   </div>
                   <h4 className="text-xl md:text-2xl font-bold text-slate-900 leading-snug group-hover:text-brand-primary transition-colors hover:underline decoration-brand-accent decoration-2 underline-offset-8">
                      {post.title}
                   </h4>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <TeamSection />

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-brand-primary rounded-3xl md:rounded-[3rem] overflow-hidden shadow-2xl">
            <div className="grid md:grid-cols-2">
              <div className="p-8 md:p-16 text-white">
                <h3 className="text-3xl md:text-4xl font-bold mb-6 md:mb-8">Ready to Partner?</h3>
                <p className="text-slate-400 mb-8 md:mb-12 text-base md:text-lg">
                  Get in touch with our technical team today for a comprehensive consultation on your chemical and service needs.
                </p>

                <div className="space-y-6 md:space-y-8">
                  <div className="flex items-start gap-4 md:gap-6 group">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 rounded-xl md:rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand-accent/20 transition-colors">
                      <Phone className="w-4 h-4 md:w-5 md:h-5 text-brand-accent" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-1">Call / WhatsApp</p>
                      <a href="tel:+2348034638006" className="block text-base md:text-lg font-bold truncate hover:text-brand-accent transition-colors">+234 803 463 8006</a>
                      <a href="https://wa.me/2348034638006" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs font-bold text-green-400 mt-1 hover:underline">
                        <MessageCircle className="w-3 h-3 fill-current" /> Chat on WhatsApp
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 md:gap-6">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 rounded-xl md:rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4 md:w-5 md:h-5 text-brand-accent" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-1">Email Us</p>
                      <p className="text-sm md:text-lg font-bold break-words">growdonsservicesltd@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 md:gap-6">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 rounded-xl md:rounded-2xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4 md:w-5 md:h-5 text-brand-accent" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-1">Visit Us</p>
                      <p className="text-sm font-medium text-slate-300">
                        New Airport Road, Off OPM Headquarters Port Harcourt, Rivers State, Nigeria
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-6 md:p-16">
                <form onSubmit={handleContactSubmit} className="space-y-5 md:space-y-6">
                  {formStatus && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-4 rounded-xl text-sm font-bold ${formStatus.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
                    >
                      {formStatus.msg}
                    </motion.div>
                  )}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-slate-500">Full Name</label>
                      <input 
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full p-4 bg-white border ${errors.name ? 'border-red-400' : 'border-slate-200'} rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary`} 
                        placeholder="John Doe" 
                      />
                      {errors.name && <p className="text-[10px] text-red-500 mt-1 font-bold">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-slate-500">Industry</label>
                      <select 
                        value={formData.industry}
                        onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                        className="w-full p-4 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary text-slate-500"
                      >
                        <option>Oil & Gas</option>
                        <option>Mining</option>
                        <option>Industrial</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-slate-500">Business Email</label>
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full p-4 bg-white border ${errors.email ? 'border-red-400' : 'border-slate-200'} rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary`} 
                      placeholder="email@company.com" 
                    />
                    {errors.email && <p className="text-[10px] text-red-500 mt-1 font-bold">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-slate-500">Your Message</label>
                    <textarea 
                      rows={4} 
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full p-4 bg-white border ${errors.message ? 'border-red-400' : 'border-slate-200'} rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary`} 
                      placeholder="How can we help your operations?"
                    ></textarea>
                    {errors.message && <p className="text-[10px] text-red-500 mt-1 font-bold">{errors.message}</p>}
                  </div>
                  <button 
                    disabled={isSubmitting}
                    className="w-full bg-brand-primary text-white py-5 rounded-xl font-bold shadow-lg shadow-brand-primary/20 hover:translate-y-[-2px] transition-all disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      "Send Inquiry"
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 pt-20 md:pt-32 pb-12 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand-primary via-brand-accent to-brand-primary opacity-50" />
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12 md:gap-16 mb-20 relative z-10">
            <div className="col-span-1 md:col-span-2 lg:col-span-1">
              <Logo light className="mb-10" />
              <p className="text-slate-400 leading-relaxed mb-10 max-w-sm font-light text-sm md:text-base">
                A premier indigenous technical chemical company dedicated to operational excellence, safety, and the growth of the Nigerian energy sector.
              </p>
              <div className="flex gap-4">
                {[
                  { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/growdons' },
                  { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/growdons' },
                  { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/growdons' },
                  { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/growdons' }
                ].map(social => (
                  <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-brand-primary transition-all text-slate-400 hover:text-white group border border-white/5 active:scale-95 shadow-lg shadow-black/20">
                    <span className="sr-only">{social.name}</span>
                    <social.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-accent mb-8 lg:mb-12">Navigation Hub</h4>
              <ul className="space-y-5 text-sm">
                {NAV_LINKS.map(link => (
                  <li key={link.name}>
                    <a href={link.href} className="text-slate-400 hover:text-brand-accent transition-all flex items-center gap-2 group">
                      <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-brand-accent" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-10">
               <div className="bg-white/5 p-8 md:p-12 rounded-[2.5rem] border border-white/10 relative overflow-hidden group">
                  <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand-primary/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <h4 className="text-xl md:text-2xl font-bold mb-3 relative z-10 text-center sm:text-left">Subscribe to Insights</h4>
                  <p className="text-slate-400 text-sm md:text-base mb-8 relative z-10 leading-relaxed text-center sm:text-left">Stay updated with the latest in the Nigerian oil and gas sector and technical chemical advancements.</p>
                  <form className="flex flex-col sm:flex-row gap-3 relative z-10" onSubmit={(e) => e.preventDefault()}>
                     <input 
                        type="email" 
                        placeholder="Business email address" 
                        className="flex-grow p-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-accent text-sm md:text-base transition-all placeholder:text-slate-600"
                     />
                     <button className="px-10 py-4 bg-brand-primary text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-brand-secondary transition-all whitespace-nowrap active:scale-95 shadow-xl shadow-brand-primary/10">
                        Join List
                     </button>
                  </form>
               </div>
               
               <div className="grid sm:grid-cols-2 gap-10 md:gap-12 px-2">
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-accent mb-5">Port Harcourt Base</h4>
                    <p className="text-sm text-slate-400 leading-relaxed font-light">New Airport Road, Off OPM Headquarters, PHC, Rivers State, Nigeria.</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-accent mb-5">Lagos Support</h4>
                    <p className="text-sm text-slate-400 leading-relaxed font-light">Strategic Support Node for Offshore Operations and Coastal Logistics.</p>
                  </div>
               </div>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col lg:flex-row justify-between items-center gap-10 relative z-10">
            <div className="flex flex-col gap-3 text-center lg:text-left">
              <p className="text-slate-500 text-xs tracking-tight">
                © {new Date().getFullYear()} <span className="text-slate-300 font-bold">GROW DONS SERVICES LIMITED</span> • Registration No: <span className="text-slate-400">RC 1902045</span>
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-x-4 gap-y-2 text-[10px] text-slate-600 font-bold uppercase tracking-widest opacity-60">
                <span>ISO 9001:2015 Compliant</span>
                <span className="hidden sm:inline opacity-30">•</span>
                <span>Indigenous Enterprise</span>
                <span className="hidden sm:inline opacity-30">•</span>
                <span>NUPRC Category A Certified</span>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-4 items-center">
              <div className="flex gap-2">
                <span className="text-slate-600 text-[10px] font-black uppercase tracking-[0.2em] border border-slate-800/50 px-5 py-2 rounded-xl bg-slate-900/50 flex items-center gap-2">
                   <ShieldCheck className="w-3 h-3 text-brand-accent" /> HSE Elite
                </span>
                <span className="text-slate-600 text-[10px] font-black uppercase tracking-[0.2em] border border-slate-800/50 px-5 py-2 rounded-xl bg-slate-900/50 flex items-center gap-2">
                   <Award className="w-3 h-3 text-brand-accent" /> Quality First
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/2348034638006"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.5, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[60] bg-[#25D366] text-white p-4 md:p-5 rounded-full shadow-[0_10px_40px_rgba(37,211,102,0.4)] flex items-center justify-center group"
      >
        <MessageCircle className="w-6 h-6 md:w-7 md:h-7 fill-current" />
        <span className="absolute right-full mr-4 bg-white text-slate-900 px-4 py-2 rounded-xl text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-slate-100">
          Chat with us
        </span>
        <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 -z-10" />
      </motion.a>
    </div>
  );
}

