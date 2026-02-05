import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const FinalCTASection = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 hero-gradient opacity-90"></div>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>
      
      <div className="section-container relative">
        <div className="max-w-4xl mx-auto text-center space-y-8 text-white">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="grid grid-cols-2 gap-2 w-16 h-16">
              <div className="rounded-md bg-white/90"></div>
              <div className="rounded-md bg-secondary"></div>
              <div className="rounded-md bg-secondary"></div>
              <div className="rounded-md bg-white/90"></div>
            </div>
          </div>

          <h2 className="text-white">Ready to Design With Clarity?</h2>
          
          <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            Start with a quick style assessment and a focused consultation, then let us guide 
            you toward a space that finally feels intentional.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 shadow-xl group font-semibold"
            >
              Take the Free Style Assessment
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-primary"
            >
              Book a Consultation Now
            </Button>
          </div>

          {/* Contact Info */}
          <div className="pt-12 text-white/80 text-sm space-y-2">
            <p>🇳🇬 Serving clients across Nigeria</p>
            <p>📧 hello@innerspaceinteriors.com • 📱 +234 XXX XXX XXXX</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
