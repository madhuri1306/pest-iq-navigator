
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24 hero-gradient">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col justify-center animate-fade-in">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground tracking-tight leading-tight">
              <span className="text-primary">AI-Powered</span> Pest
              <br />
              Identification & Management
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl">
              Revolutionize your farming practices with our intelligent pest management solution. 
              Identify pests instantly, get targeted pesticide recommendations, and contribute to a 
              sustainable agricultural ecosystem.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link to="/upload" className="btn-primary px-8 py-3 text-base">
                Identify a Pest
              </Link>
              <Link to="/about" className="btn-outline px-8 py-3 text-base flex items-center">
                Learn More <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="relative flex justify-center animate-slide-up animation-delay-300">
            <div className="relative w-full max-w-md">
              <div className="absolute -top-4 -left-4 w-72 h-72 bg-leaf-200 rounded-full opacity-50 filter blur-3xl animate-pulse-subtle"></div>
              <div className="absolute -bottom-8 -right-8 w-72 h-72 bg-soil-200 rounded-full opacity-50 filter blur-3xl animate-pulse-subtle"></div>
              <div className="relative glass-card rounded-2xl shadow-glass-card overflow-hidden">
                <div className="aspect-square w-full bg-gradient-to-br from-leaf-50 to-white flex items-center justify-center">
                  <div className="absolute inset-0 overflow-hidden">
                    <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
                      <defs>
                        <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
                          <path d="M0 32V0h32" fill="none" stroke="rgba(0, 0, 0, 0.03)" strokeWidth="0.5"></path>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid)"></rect>
                    </svg>
                  </div>
                  <div className="relative rounded-xl overflow-hidden w-3/4 h-3/4 shadow-lg">
                    <div className="absolute inset-0 bg-gradient-to-br from-leaf-500 to-leaf-600 opacity-90"></div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
                      <div className="text-3xl font-bold mb-4">PestIQ</div>
                      <div className="text-sm opacity-90 mb-6">AI-Powered Pest Navigator</div>
                      <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mb-6">
                        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                          <span className="text-leaf-600 text-xl font-bold">PΦ</span>
                        </div>
                      </div>
                      <div className="text-xs opacity-80">Upload. Identify. Solve.</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
