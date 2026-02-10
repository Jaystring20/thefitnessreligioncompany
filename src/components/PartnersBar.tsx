import fitnessReligionLogo from '@/assets/logos/fitness-religion-logo.png';
import qshelterLogo from '@/assets/logos/qshelter-logo.png';
import estateLogo from '@/assets/logos/2004-estate-logo.png';
import rangoLogo from '@/assets/logos/rango-logo.png';
import infuseLogo from '@/assets/logos/infuse-logo.png';
import ehaClinicsLogo from '@/assets/logos/eha-clinics-logo.png';
import novareFitnessLogo from '@/assets/logos/novare-fitness-logo.png';
import liquidBlackLogo from '@/assets/logos/liquid-black-logo.png';
import dchLogo from '@/assets/logos/dch-logo-clean.png';

const partners = [
  { name: 'Fitness Religion', logo: fitnessReligionLogo },
  { name: 'QShelter', logo: qshelterLogo },
  { name: '2004 Estate', logo: estateLogo },
  { name: 'Rango Restaurant', logo: rangoLogo },
  { name: 'Infuse', logo: infuseLogo },
  { name: 'EHA Clinics', logo: ehaClinicsLogo },
  { name: 'Novare Fitness Club', logo: novareFitnessLogo },
  { name: 'Liquid Black', logo: liquidBlackLogo },
  { name: 'Digital Creatives Hub', logo: dchLogo },
];

const PartnersBar = () => {
  return (
    <div className="w-full bg-primary py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs uppercase tracking-[0.3em] text-primary-foreground/60 font-medium text-center mb-6">
          Our Partners &amp; Sponsors
        </p>
      </div>

      <div className="partners-slider">
        <div className="partners-track">
          {[...partners, ...partners].map((partner, i) => (
            <div key={`${partner.name}-${i}`} className="partner-item">
              <img
                src={partner.logo}
                alt={partner.name}
                className="h-10 md:h-12 w-auto max-w-[100px] md:max-w-[120px] object-contain opacity-70 hover:opacity-100 hover:scale-[1.08] hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.3)] transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PartnersBar;
