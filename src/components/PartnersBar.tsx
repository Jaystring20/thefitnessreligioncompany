import fitnessReligionLogo from '@/assets/logos/fitness-religion-logo-transparent.png';
import qshelterLogo from '@/assets/logos/qshelter-logo.png';
import estateLogo from '@/assets/logos/2004-estate-logo.png';
import rangoLogo from '@/assets/logos/rango-logo.png';
import infuseLogo from '@/assets/logos/infuse-logo.png';
import ehaClinicsLogo from '@/assets/logos/eha-clinics-logo.png';
import novareFitnessLogo from '@/assets/logos/novare-fitness-logo.png';
import liquidBlackLogo from '@/assets/logos/liquid-black-logo.png';
import riteFoodsLogo from '@/assets/logos/rite-foods-logo.png';
import pocariSweatLogo from '@/assets/logos/pocari-sweat-logo.png';
import iFitnessGymLogo from '@/assets/logos/i-fitness-gym-logo.jpg';

const partners = [
  { name: 'QShelter', logo: qshelterLogo, headline: true },
  { name: '2004 Estate', logo: estateLogo, headline: true },
  { name: 'Fitness Religion', logo: fitnessReligionLogo, headline: true },
  { name: 'Rango Restaurant', logo: rangoLogo },
  { name: 'Infuse', logo: infuseLogo },
  { name: 'EHA Clinics', logo: ehaClinicsLogo },
  { name: 'Novare Fitness Club', logo: novareFitnessLogo },
  { name: 'Liquid Black', logo: liquidBlackLogo },
  { name: 'Rite Foods', logo: riteFoodsLogo },
  { name: 'Pocari Sweat', logo: pocariSweatLogo },
  { name: 'i-Fitness Gym', logo: iFitnessGymLogo },
];

const PartnersBar = () => {
  return (
    <div id="partners-bar" className="w-full bg-primary py-6">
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
                className={`w-auto object-contain opacity-80 hover:opacity-100 hover:scale-[1.15] transition-all duration-300 ${
                  partner.headline
                    ? 'h-20 md:h-24 max-w-[200px] md:max-w-[220px]'
                    : 'h-14 md:h-16 max-w-[130px] md:max-w-[160px]'
                }`}
                
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PartnersBar;
