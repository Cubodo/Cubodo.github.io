import React from 'react';
import { SiteSettings, EducationItem } from '../types';
import { Award, GraduationCap, MapPin, Mail, Phone, ArrowUpRight, CheckCircle2, ShieldCheck } from 'lucide-react';

interface AboutSectionProps {
  siteSettings: SiteSettings;
  education: EducationItem[];
  onOpenRedDotModal: () => void;
  onContactClick: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  siteSettings,
  education,
  onOpenRedDotModal,
  onContactClick,
}) => {
  return (
    <section id="about" className="py-16 sm:py-20 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div className="border-b border-[#F4F4F5] pb-6 space-y-1">
        <p className="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-[0.2em] font-display">
          About the Designer
        </p>
        <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#18181B] tracking-tight uppercase">
          Crafting Hardware with Technical Rigor
        </h2>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Photo & Quick Credentials Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="relative border border-[#E4E4E7] bg-white group">
            <img
              src="/images/amit_kumar.jpg"
              alt={siteSettings.designerName}
              className="w-full aspect-[4/3] sm:aspect-[1/1] object-cover object-top group-hover:scale-102 transition-transform duration-500"
            />
          </div>

          {/* Quick Info Box */}
          <div className="bg-white p-6 border border-[#F4F4F5] space-y-4">
            <h3 className="font-display font-bold text-xs uppercase tracking-widest text-[#18181B]">
              Credentials Summary
            </h3>

            <ul className="space-y-3 text-xs text-[#52525B]">
              <li className="flex items-start gap-2.5">
                <div className="w-1.5 h-1.5 bg-[#CCFF00] mt-1.5 shrink-0"></div>
                <span>
                  <strong>5.5+ Years Experience</strong> across Casio India Corp, VIP Industries, TCS, and Monarch Innovation.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="w-1.5 h-1.5 bg-[#CCFF00] mt-1.5 shrink-0"></div>
                <span>
                  <strong>IIT Bombay (IDC) M.Des Alum</strong> specializing in advanced parametric CAD, ergonomics, and circular hardware design.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="w-1.5 h-1.5 bg-[#CCFF00] mt-1.5 shrink-0"></div>
                <span>
                  <strong>End-to-End Product Lifecycle</strong> from initial sketches to 3D printing, CMF swatches, and mass tooling approval.
                </span>
              </li>
            </ul>

            <div className="pt-2 border-t border-[#F4F4F5] flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#A1A1AA]">
                {siteSettings.location}
              </span>
              <button
                onClick={onContactClick}
                className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-[#18181B] hover:text-[#CCFF00] transition-colors"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Biography, Philosophy & Education */}
        <div className="lg:col-span-7 space-y-8">
          {/* Bio text */}
          <div className="prose prose-neutral max-w-none space-y-4 text-[#52525B] leading-relaxed text-xs sm:text-sm font-sans">
            <p>
              As an Industrial Designer, I bring a thoughtful balance of creativity, technical know-how, and a strong appreciation for well-crafted products. With roots in accessory design and bespoke craftsmanship, my journey has been shaped by a genuine passion for creating designs that are both beautiful and practical.
            </p>
            <p>
              Over the past 5.5 years, I have had the privilege of designing products that reach millions of consumers—ranging from localized Casio wristwatches (G-Shock & Sheen) to VIP Aerolite polycarbonate travel suitcases, urban EV chargers at Monarch Innovation, and bespoke blown-glass lighting featured at <strong>India Design 2020</strong>.
            </p>
            <p>
              My design philosophy is grounded in <strong>content-first minimalism</strong>, mathematical form discipline, and tactile material integrity. Every bevel, parting line, texture grain, and radius is intentionally engineered to serve ergonomics and durability.
            </p>
          </div>

          {/* Design Philosophy Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 bg-white border border-[#F4F4F5] space-y-2">
              <div className="w-7 h-7 bg-[#18181B] text-[#CCFF00] flex items-center justify-center font-display font-bold text-xs">
                01
              </div>
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-[#18181B]">
                Form Follows Tactile Emotion
              </h4>
              <p className="text-xs text-[#71717A] leading-relaxed">
                Products should evoke delight through cool-touch anodized metals, soft dampening springs, and intuitive grip geometry.
              </p>
            </div>

            <div className="p-5 bg-white border border-[#F4F4F5] space-y-2">
              <div className="w-7 h-7 bg-[#18181B] text-[#CCFF00] flex items-center justify-center font-display font-bold text-xs">
                02
              </div>
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-[#18181B]">
                Design for Tooling Precision
              </h4>
              <p className="text-xs text-[#71717A] leading-relaxed">
                CAD models are prepared with exact draft angles, rib thickness rules, and wall uniformity for seamless injection molding and CNC machining.
              </p>
            </div>
          </div>

          {/* Education Timeline */}
          <div className="space-y-4 pt-4 border-t border-[#F4F4F5]">
            <h3 className="font-display font-bold text-lg text-[#18181B] uppercase tracking-tight flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#18181B]" />
              <span>Academic Foundation</span>
            </h3>

            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id} className="p-4 bg-white border border-[#F4F4F5] space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-display font-bold text-xs uppercase tracking-wider text-[#18181B]">
                      {edu.institution}
                    </h4>
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 bg-[#F4F4F5] text-[#18181B]">
                      {edu.period}
                    </span>
                  </div>
                  <div className="text-xs font-bold text-[#18181B] uppercase tracking-wider">
                    {edu.degree}
                  </div>
                  {edu.highlights && (
                    <p className="text-xs text-[#71717A] pt-1 leading-relaxed">
                      {edu.highlights}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
