
import { Sprout, ThumbsUp, AlertTriangle, BarChart, Droplets, ShieldCheck } from 'lucide-react';

const RecommendationSection = () => {
  return (
    <section className="py-16 sm:py-24 bg-leaf-50">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="section-heading">Smart Pesticide Recommendations</h2>
          <p className="section-subheading">
            Our system suggests the most effective and environmentally responsible pesticide solutions
            based on the specific pest identified and farmer feedback.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Recommendation Display */}
          <div className="lg:col-span-2">
            <div className="glass-card rounded-2xl shadow-glass-card overflow-hidden bg-white">
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="p-8 border-r border-gray-100">
                  <h3 className="text-xl font-semibold mb-6">Tailored Recommendations</h3>
                  
                  <div className="space-y-5">
                    <div className="flex gap-4">
                      <div className="p-2 rounded-full bg-leaf-100 text-leaf-700 shrink-0 mt-1">
                        <Sprout size={18} />
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">Pest-Specific Solutions</h4>
                        <p className="text-sm text-muted-foreground">
                          Recommendations tailored to the exact pest species affecting your crops
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex gap-4">
                      <div className="p-2 rounded-full bg-leaf-100 text-leaf-700 shrink-0 mt-1">
                        <ThumbsUp size={18} />
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">Farmer-Verified</h4>
                        <p className="text-sm text-muted-foreground">
                          Solutions backed by positive reviews and success stories from other farmers
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex gap-4">
                      <div className="p-2 rounded-full bg-leaf-100 text-leaf-700 shrink-0 mt-1">
                        <AlertTriangle size={18} />
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">Risk Assessment</h4>
                        <p className="text-sm text-muted-foreground">
                          Clear information about potential risks and safety precautions
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex gap-4">
                      <div className="p-2 rounded-full bg-leaf-100 text-leaf-700 shrink-0 mt-1">
                        <BarChart size={18} />
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">Effectiveness Metrics</h4>
                        <p className="text-sm text-muted-foreground">
                          Data-driven insights into expected effectiveness for your specific situation
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-8 bg-gradient-to-br from-white to-leaf-50">
                  <div className="p-6 rounded-xl bg-white shadow-sm border border-gray-100">
                    <div className="flex justify-between items-start mb-6">
                      <h4 className="font-medium">Sample Recommendation</h4>
                      <div className="px-2 py-1 bg-leaf-100 text-leaf-700 rounded text-xs font-medium">
                        Eco-Friendly
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm font-medium mb-1">Identified Pest</p>
                        <div className="flex items-center gap-2 text-lg">
                          <span className="font-semibold">Aphid (Aphidoidea)</span>
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-sm font-medium mb-1">Recommended Treatment</p>
                        <div className="flex items-center gap-2 text-lg">
                          <span className="font-semibold">Neem Oil Extract</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 mt-4">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 rounded-full bg-green-100 text-green-700">
                            <Droplets size={14} />
                          </div>
                          <span className="text-sm">Organic</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 rounded-full bg-blue-100 text-blue-700">
                            <ShieldCheck size={14} />
                          </div>
                          <span className="text-sm">Low Toxicity</span>
                        </div>
                      </div>
                      
                      <div className="pt-3 mt-3 border-t border-gray-100">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-leaf-500 h-2.5 rounded-full" style={{ width: '85%' }}></div>
                          </div>
                          <span className="text-sm font-medium">85%</span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Effectiveness rating based on 328 farmer reviews
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-medium mb-4">Why Our Recommendations Matter</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Our AI-powered system analyzes thousands of data points to provide you with
                the most effective and environmentally responsible pest management solutions.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <CheckIcon className="shrink-0 mt-1" />
                  <span>Reduced chemical usage</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckIcon className="shrink-0 mt-1" />
                  <span>Higher crop yields</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckIcon className="shrink-0 mt-1" />
                  <span>Environmentally sustainable</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckIcon className="shrink-0 mt-1" />
                  <span>Cost-effective solutions</span>
                </li>
              </ul>
            </div>
            
            <div className="glass-card rounded-2xl p-6 bg-gradient-to-br from-soil-50 to-soil-100">
              <h3 className="text-lg font-medium mb-3">Farmer Testimonial</h3>
              <blockquote className="text-muted-foreground text-sm italic">
                "The pesticide recommendations provided by PestIQ have transformed how I manage insect infestations. 
                I've reduced my chemical usage by 30% while maintaining higher crop yields."
              </blockquote>
              <div className="mt-4 flex items-center">
                <div className="w-8 h-8 rounded-full bg-soil-200 flex items-center justify-center text-soil-700 font-medium">
                  JD
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium">John Dewey</p>
                  <p className="text-xs text-muted-foreground">Corn Farmer, Iowa</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const CheckIcon = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`text-leaf-600 ${className}`}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
};

export default RecommendationSection;
