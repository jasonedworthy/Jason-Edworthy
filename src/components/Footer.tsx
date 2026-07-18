import { Phone, ShieldCheck, MapPin, ExternalLink } from 'lucide-react';
import { NAV_LINKS } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="bg-brand-blue text-white border-t-2 border-brand-gold pt-16 pb-8 relative overflow-hidden">
      {/* Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-4 space-y-6">
            <a href="https://jason-edworthy.co.uk/" className="flex items-center group">
              <img
                src="https://jason-edworthy.co.uk/wp-content/uploads/2025/06/Jason-Edworthy-Party-Wall.png"
                alt="Jason Edworthy Party Wall Surveyors"
                referrerPolicy="no-referrer"
                className="h-12 sm:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </a>

            <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
              Providing specialist statutory services under the Party Wall etc. Act 1996. We deliver professional Schedule of Condition reports, formal notice drafts, and co-sign legally resilient Party Wall Awards across all regions of England.
            </p>

            {/* Accreditations indicators */}
            <div className="flex items-center space-x-3 bg-brand-navy-light/60 p-3 rounded border border-slate-800">
              <ShieldCheck className="h-5 w-5 text-brand-gold flex-shrink-0" />
              <span className="font-sans text-[10px] sm:text-xs text-slate-300 font-semibold uppercase tracking-wider leading-tight">
                Regulated Faculty of Party Wall Surveyors Fellows
              </span>
            </div>
          </div>

          {/* Col 2: Internal Links Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-6">
            <div>
              <h4 className="font-mono text-xs font-bold text-brand-gold uppercase tracking-widest mb-4">
                Statutory Services
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <a
                    id="footer-link-pw-disputes"
                    href="https://jason-edworthy.co.uk/party-walls-disputes/"
                    className="font-sans text-xs sm:text-sm text-slate-400 hover:text-brand-gold transition-colors inline-flex items-center space-x-1"
                  >
                    <span>Party Wall Disputes</span>
                  </a>
                </li>
                <li>
                  <a
                    id="footer-link-boundary-walls"
                    href="https://jason-edworthy.co.uk/boundary-walls/"
                    className="font-sans text-xs sm:text-sm text-slate-400 hover:text-brand-gold transition-colors inline-flex items-center space-x-1"
                  >
                    <span>Boundary Walls</span>
                  </a>
                </li>
                <li>
                  <a
                    id="footer-link-row-disputes"
                    href="https://jason-edworthy.co.uk/private-right-of-way-disputes/"
                    className="font-sans text-xs sm:text-sm text-slate-400 hover:text-brand-gold transition-colors inline-flex items-center space-x-1"
                  >
                    <span>Right of Way Disputes</span>
                  </a>
                </li>
                <li>
                  <a
                    id="footer-link-roles"
                    href="https://jason-edworthy.co.uk/party-wall-roles/"
                    className="font-sans text-xs sm:text-sm text-slate-400 hover:text-brand-gold transition-colors inline-flex items-center space-x-1"
                  >
                    <span>Party Wall Roles</span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs font-bold text-brand-gold uppercase tracking-widest mb-4">
                Practice Information
              </h4>
              <ul className="space-y-2.5">
                {NAV_LINKS.filter(link => ['Home', 'FAQ', 'Join Our Team', 'Contact'].includes(link.name)).map((link) => (
                  <li key={link.name}>
                    <a
                      id={`footer-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                      href={link.url}
                      className="font-sans text-xs sm:text-sm text-slate-400 hover:text-brand-gold transition-colors inline-flex items-center space-x-1"
                    >
                      <span>{link.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Col 3: Contact quick links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-mono text-xs font-bold text-brand-gold uppercase tracking-widest">
              Direct Contact
            </h4>
            
            <div className="space-y-3">
              <a
                id="footer-contact-phone"
                href="tel:03300101381"
                className="flex items-center space-x-2 text-xs sm:text-sm text-slate-300 hover:text-brand-gold transition-colors group font-mono"
              >
                <Phone className="h-4 w-4 text-brand-gold flex-shrink-0" />
                <span>03300 101 381</span>
              </a>

              <div className="flex items-center space-x-2 text-xs text-slate-400">
                <MapPin className="h-4 w-4 text-brand-gold flex-shrink-0" />
                <span>England-wide Coverage</span>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="pt-2 flex flex-col space-y-1.5 border-t border-slate-800">
              <span className="font-mono text-[9px] tracking-wider text-slate-400 uppercase font-bold">REGISTRATION BODY</span>
              <span className="font-sans text-[10px] text-slate-300">Fellows of the Faculty of Party Wall Surveyors</span>
            </div>
          </div>

        </div>

        {/* Lower Disclaimer & Rights */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center md:justify-between text-slate-400 space-y-4 md:space-y-0">
          
          <div className="space-y-2 max-w-2xl">
            <p className="font-sans text-[11px] leading-relaxed">
              <strong>Statutory Disclosure:</strong> Jason Edworthy Party Wall Surveyors is a trade style representing qualified professional surveyors specializing in the administration of the Party Wall etc. Act 1996. Any guidance or tools provided on this portal are designed to establish compliance parameters and do not substitute for formal statutory surveyor appointments under Section 10 of the Act.
            </p>
            <p className="font-sans text-[10px]">
              &copy; {currentYear} Jason Edworthy Party Wall Surveyors. All rights reserved. 
            </p>
          </div>

          <div className="flex space-x-4">
            <a
              href="https://jason-edworthy.co.uk/"
              className="font-sans text-[11px] text-slate-400 hover:text-brand-gold transition-colors underline"
            >
              Privacy Policy
            </a>
            <a
              href="https://jason-edworthy.co.uk/"
              className="font-sans text-[11px] text-slate-400 hover:text-brand-gold transition-colors underline"
            >
              Terms of Engagement
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}
