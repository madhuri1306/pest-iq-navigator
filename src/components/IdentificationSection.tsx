
import { Upload, Image, CheckCircle, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const IdentificationSection = () => {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="section-heading">Accurate Pest Identification</h2>
            <p className="section-subheading">
              Our advanced AI technology identifies insect pests with exceptional accuracy, allowing for precisely
              targeted treatment solutions.
            </p>
            
            <div className="space-y-6 mt-8">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-full bg-leaf-100 text-leaf-700 mt-1">
                  <CheckCircle size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">Image Recognition Technology</h3>
                  <p className="text-muted-foreground">
                    Our system leverages sophisticated image recognition algorithms to identify pest species from your 
                    photos with remarkable accuracy.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-full bg-leaf-100 text-leaf-700 mt-1">
                  <CheckCircle size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">Continuously Learning</h3>
                  <p className="text-muted-foreground">
                    The AI model evolves and improves over time as more farmers contribute images, enhancing its 
                    identification capabilities continuously.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-full bg-leaf-100 text-leaf-700 mt-1">
                  <CheckCircle size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">Detailed Pest Information</h3>
                  <p className="text-muted-foreground">
                    Receive comprehensive information about the identified pest, including its lifecycle, crop impact, 
                    and behavioral patterns.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-10">
              <Link to="/upload" className="btn-primary">
                Try Pest Identification
              </Link>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 relative">
            <div className="glass-card rounded-2xl shadow-glass-card overflow-hidden">
              <div className="bg-white p-6">
                <div className="bg-gray-50 rounded-xl p-6 mb-6 flex flex-col items-center justify-center border border-dashed border-gray-200">
                  <div className="p-3 rounded-full bg-leaf-100 text-leaf-500 mb-4">
                    <Upload size={28} />
                  </div>
                  <h3 className="font-medium text-lg mb-1">Upload Pest Image</h3>
                  <p className="text-sm text-center text-muted-foreground mb-4">
                    Drag and drop your image or click to browse
                  </p>
                  <button className="btn-outline text-sm">
                    <Image className="mr-2 h-4 w-4" /> Select Image
                  </button>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-leaf-50 rounded-lg">
                  <div className="flex items-center">
                    <div className="p-2 rounded-full bg-leaf-100 text-leaf-700 mr-3">
                      <AlertCircle size={18} />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium">For Best Results</h4>
                      <p className="text-xs text-muted-foreground">
                        Ensure good lighting and clear focus on the pest
                      </p>
                    </div>
                  </div>
                  <Link to="/tips" className="text-primary text-sm font-medium hover:underline">
                    Photography Tips
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IdentificationSection;
