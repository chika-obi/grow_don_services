import React, { useEffect, useState, useMemo } from 'react';
import { geoMercator, geoPath } from 'd3-geo';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Info, Settings, Droplets, ShieldCheck, Factory, Loader2 } from 'lucide-react';

interface StateData {
  id: string;
  name: string;
  services: string[];
  type: 'hub' | 'operational' | 'expansion';
}

const REGIONAL_INFO: Record<string, StateData> = {
  "Rivers": {
    id: "Rivers",
    name: "Rivers State",
    type: "hub",
    services: [
      "Operational Headquarters (Port Harcourt)",
      "Vessel and Tank Cleaning",
      "Drilling Fluids / Mud Services",
      "Chemical Supply & Logistics",
      "Full Engineering Support"
    ]
  },
  "Lagos": {
    id: "Lagos",
    name: "Lagos",
    type: "operational",
    services: [
      "Commodity Chemical Supply",
      "Equipment Logistics",
      "Offshore Engineering Support",
      "Industrial Consumables"
    ]
  },
  "Delta": {
    id: "Delta",
    name: "Delta State",
    type: "operational",
    services: [
      "Oilfield Equipment Rentals",
      "Brine Filtration Services",
      "Waste Water Treatment",
      "Production Chemicals"
    ]
  },
  "Akwa Ibom": {
    id: "Akwa Ibom",
    name: "Akwa Ibom",
    type: "operational",
    services: [
      "Offshore Support Services",
      "Stimulation Chemicals",
      "Solid Control Services"
    ]
  },
  "Kano": {
    id: "Kano",
    name: "Kano",
    type: "expansion",
    services: [
      "Mining Chemical Solutions",
      "Industrial Cleaning Products",
      "Commodity Trading"
    ]
  },
  "Federal Capital Territory": {
    id: "FCT",
    name: "Abuja (FCT)",
    type: "operational",
    services: [
      "Consultancy Services",
      "Regulatory Compliance Support",
      "Corporate Logistics"
    ]
  }
};

const NIGERIA_GEOJSON_URL = "https://code.highcharts.com/mapdata/countries/ng/ng-all.geo.json";

export const OperationalMap: React.FC = () => {
  const [geoData, setGeoData] = useState<any>(null);
  const [selectedState, setSelectedState] = useState<string | null>("Rivers");
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInquiry = () => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      alert(`Inquiry sent for ${selectedState}!`);
    }, 2000);
  };

  useEffect(() => {
    fetch(NIGERIA_GEOJSON_URL)
      .then(res => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then(data => {
        setGeoData(data);
        setError(null);
      })
      .catch(err => {
        console.error("Error loading GeoJSON:", err);
        setError("Unable to load the interactive map. Please try again later.");
      });
  }, []);

  const projection = useMemo(() => {
    return geoMercator()
      .center([8.6753, 9.0820]) // Center of Nigeria
      .scale(2500)
      .translate([300, 250]);
  }, []);

  const pathGenerator = useMemo(() => {
    return geoPath().projection(projection);
  }, [projection]);

  if (error) {
    return (
      <div className="w-full h-[500px] flex items-center justify-center bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2.5rem] flex-col gap-4">
        <p className="text-slate-500 font-medium">{error}</p>
        <button onClick={() => window.location.reload()} className="px-6 py-2 bg-brand-primary text-white rounded-lg text-sm font-semibold">Retry</button>
      </div>
    );
  }

  if (!geoData) {
    return (
      <div className="w-full h-[500px] flex items-center justify-center bg-slate-100 rounded-3xl animate-pulse">
        <p className="text-slate-400 font-medium">Loading operational map...</p>
      </div>
    );
  }

  const selectedInfo = selectedState ? REGIONAL_INFO[selectedState] : null;

  return (
    <div className="grid lg:grid-cols-5 gap-8 items-start">
      <div className="lg:col-span-3 bg-white p-6 rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden relative">
        <div className="absolute top-6 left-6 z-10">
          <h4 className="text-sm font-bold text-brand-secondary uppercase tracking-widest mb-1">Interactive Coverage</h4>
          <p className="text-xs text-slate-500">Click a shaded area to see regional services</p>
        </div>

        <svg viewBox="0 0 600 500" className="w-full h-auto cursor-pointer drop-shadow-xl">
          <g>
            {geoData.features.map((feature: any, idx: number) => {
              const stateName = feature.properties.name || feature.properties.state || feature.properties['hc-key']?.split('-')[1]?.toUpperCase();
              const info = REGIONAL_INFO[stateName];
              const isSelected = selectedState === stateName;
              const isHovered = hoveredState === stateName;
              const hasService = !!info;

              return (
                <motion.path
                  key={feature.id || stateName}
                  d={pathGenerator(feature) || ""}
                  initial={false}
                  animate={{
                    fill: isSelected 
                      ? "#0F172A" 
                      : isHovered 
                        ? (hasService ? "#B45309" : "#e2e8f0")
                        : (hasService ? (info.type === 'hub' ? "#B45309" : "#F59E0B") : "#f1f5f9"),
                    stroke: isSelected ? "#fff" : "#cbd5e1",
                    strokeWidth: isSelected ? 2 : 0.5,
                  }}
                  whileHover={{ scale: hasService ? 1.01 : 1, zIndex: 10 }}
                  onClick={() => hasService && setSelectedState(stateName)}
                  onMouseEnter={() => setHoveredState(stateName)}
                  onMouseLeave={() => setHoveredState(null)}
                  className="transition-all duration-300"
                />
              );
            })}
          </g>
        </svg>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">
           <div className="flex items-center gap-2">
             <div className="w-3 h-3 rounded-full bg-brand-secondary" />
             <span>Main Hub</span>
           </div>
           <div className="flex items-center gap-2">
             <div className="w-3 h-3 rounded-full bg-brand-accent" />
             <span>Operational Areas</span>
           </div>
           <div className="flex items-center gap-2">
             <div className="w-3 h-3 rounded-full bg-slate-200 border border-slate-300" />
             <span>Future Expansion</span>
           </div>
        </div>
      </div>

      <div className="lg:col-span-2 h-full">
        <AnimatePresence mode="wait">
          {selectedInfo ? (
            <motion.div
              key={selectedInfo.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-brand-primary text-white p-8 rounded-[2.5rem] h-full shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h4 className="text-2xl font-bold text-brand-accent">{selectedInfo.name}</h4>
                  <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">Region: {selectedInfo.type === 'hub' ? 'Headquarters' : 'Service Node'}</p>
                </div>
                <div className="p-3 bg-white/10 rounded-2xl">
                  {selectedInfo.type === 'hub' ? <Factory className="w-6 h-6" /> : <Settings className="w-6 h-6" />}
                </div>
              </div>

              <div className="flex-grow">
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Available Services</p>
                <div className="space-y-4">
                  {selectedInfo.services.map((service, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-3 group"
                    >
                      <div className="mt-1 w-5 h-5 rounded-full bg-brand-secondary/30 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-secondary transition-colors">
                        <MapPin className="w-3 h-3 text-brand-accent" />
                      </div>
                      <span className="text-sm text-slate-300 group-hover:text-white transition-colors">{service}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-white/10">
                <button 
                  disabled={isSubmitting}
                  onClick={handleInquiry}
                  className="w-full bg-white text-brand-primary py-4 rounded-xl font-bold text-sm hover:bg-brand-accent transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      Inquire for this Region <Info className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="bg-slate-100 p-8 rounded-[2.5rem] h-full border border-dashed border-slate-300 flex flex-col items-center justify-center text-center">
               <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
                 <MapPin className="w-8 h-8 text-brand-secondary animate-bounce" />
               </div>
               <h4 className="text-xl font-bold mb-2">Select a Region</h4>
               <p className="text-sm text-slate-500 max-w-[200px]">Click on the highlighted states to explore our localized service capabilities.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
