import { motion } from "motion/react";
import { Users, GraduationCap, Award, Linkedin, Mail } from "lucide-react";

const TEAM_MEMBERS = [
  {
    name: "Dr. Kola Panukuchikaobi",
    role: "Chief Executive Officer / MD",
    qualification: "Ph.D. Chemical Engineering",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400",
    experience: "25+ Years in Specialty Chemicals",
    bio: "Visionary leader driving the strategic growth and technical excellence of Grow Dons."
  },
  {
    name: "Engr. Benson Olawale",
    role: "Technical Operations Director",
    qualification: "M.Eng Petroleum Engineering",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400",
    experience: "20+ Years Field Experience",
    bio: "Expert in completion fluids and downhole chemical applications across the Niger Delta."
  },
  {
    name: "Mrs. Grace Adebayo",
    role: "Director of Administration & HR",
    qualification: "MBA Strategic Management",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    experience: "15+ Years Corporate Governance",
    bio: "Leading our human capital development and operational compliance programs."
  },
  {
    name: "Engr. Emeka Okonkwo",
    role: "Head of Industrial Services",
    qualification: "B.Tech Industrial Chemistry",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400",
    experience: "12+ Years Vessel/Tank Maintenance",
    bio: "Pioneering automated cleaning solutions for offshore and onshore assets."
  }
];

export const TeamSection = () => {
  return (
    <section id="team" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/4 h-full industrial-grid opacity-[0.03]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-16 md:mb-20">
          <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-[0.3em] mb-4">Leadership & Talent</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
            The Minds Behind <span className="text-brand-primary">Indigenous Excellence</span>
          </h3>
          <p className="text-slate-600 text-lg leading-relaxed font-light">
            Our management team combines decades of international experience with deep localized technical insights to deliver world-class solutions.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {TEAM_MEMBERS.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="relative mb-6 overflow-hidden rounded-[2.5rem] bg-slate-100 aspect-[4/5]">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Hover Socials */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 translate-y-10 group-hover:translate-y-0 transition-transform duration-500 opacity-0 group-hover:opacity-100">
                  <a href="#" className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white hover:bg-brand-accent hover:text-brand-primary transition-all">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white hover:bg-brand-accent hover:text-brand-primary transition-all">
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 mb-1">
                   <div className="h-[1px] w-4 bg-brand-accent" />
                   <span className="text-[10px] font-black uppercase tracking-widest text-brand-secondary">{member.role}</span>
                </div>
                <h4 className="text-xl font-bold text-slate-900 group-hover:text-brand-primary transition-colors">{member.name}</h4>
                
                <div className="flex flex-col gap-2 pt-2">
                   <div className="flex items-center gap-3 text-slate-500">
                      <GraduationCap className="w-4 h-4 text-brand-accent/60" />
                      <span className="text-xs font-bold">{member.qualification}</span>
                   </div>
                   <div className="flex items-center gap-3 text-slate-500">
                      <Award className="w-4 h-4 text-brand-accent/60" />
                      <span className="text-xs font-medium">{member.experience}</span>
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-10 bg-slate-50 rounded-[3rem] border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-10">
           <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-brand-primary rounded-2xl flex items-center justify-center text-brand-accent">
                 <Users className="w-8 h-8" />
              </div>
              <div>
                 <h4 className="text-xl font-bold">Indigenous Expertise</h4>
                 <p className="text-slate-500 text-sm">Empowering Nigerian professionals through technical mentorship.</p>
              </div>
           </div>
           <motion.a 
             href="#contact"
             whileHover={{ scale: 1.05 }}
             whileTap={{ scale: 0.95 }}
             className="px-8 py-4 bg-white border border-slate-200 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all shadow-xl shadow-slate-200/50"
           >
             Work with our experts
           </motion.a>
        </div>
      </div>
    </section>
  );
};
