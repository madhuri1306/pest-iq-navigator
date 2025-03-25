
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '@/components/ui/button';
import { SearchCheck, ArrowRight, Info, Bug, AlertCircle, ShieldCheck } from 'lucide-react';

const commonPests = [
  {
    id: 1,
    name: 'Aphids',
    description: 'Small sap-sucking insects that can appear in a range of colors.',
    damageType: 'Sap-sucking, disease vectors',
    image: 'https://placehold.co/400x300/e2f0d9/2a7221?text=Aphids',
  },
  {
    id: 2,
    name: 'Corn Earworm',
    description: 'Caterpillars that feed on corn, tomatoes, and cotton.',
    damageType: 'Fruit/seed consumption',
    image: 'https://placehold.co/400x300/f5e8d3/8c6d46?text=Corn+Earworm',
  },
  {
    id: 3,
    name: 'Japanese Beetle',
    description: 'Metallic green beetles that skeletonize leaves.',
    damageType: 'Leaf consumption',
    image: 'https://placehold.co/400x300/d9e8f5/2b5d8c?text=Japanese+Beetle',
  },
  {
    id: 4,
    name: 'Spider Mites',
    description: 'Tiny arachnids that cause stippling on leaves.',
    damageType: 'Sap-sucking',
    image: 'https://placehold.co/400x300/f5d3d3/8c2b2b?text=Spider+Mites',
  },
];

const IdentifyPage = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('visual');
  const [selectedPest, setSelectedPest] = useState<number | null>(null);

  // Navigate to recommendations with the selected pest
  const handleGetRecommendations = (pestName: string) => {
    toast({
      title: `${pestName} identified!`,
      description: "Finding the best control methods for this pest...",
    });
    navigate(`/recommendations?pest=${pestName}`);
  };

  // Handle pest selection
  const handlePestSelect = (pestId: number) => {
    setSelectedPest(pestId);
    const pest = commonPests.find(p => p.id === pestId);
    
    if (pest) {
      toast({
        title: "Pest Identified",
        description: `Selected: ${pest.name}`,
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-soil-50 to-white">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex justify-center items-center p-2 rounded-full bg-soil-100 text-soil-800 mb-4">
              <SearchCheck size={24} className="mr-2" />
              <span className="font-medium">Pest Identification</span>
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">Identify Your Crop Pests</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Quickly identify the insects affecting your crops and learn about targeted control methods.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="col-span-1 md:col-span-1 space-y-5">
              <div className="glass-card p-6 rounded-xl border border-soil-100">
                <h2 className="text-xl font-semibold mb-4">Identification Methods</h2>
                
                <div className="flex flex-col space-y-2">
                  <Button 
                    variant={activeTab === 'visual' ? 'default' : 'outline'} 
                    className={`justify-start ${activeTab === 'visual' ? 'bg-soil-600 hover:bg-soil-700' : ''}`}
                    onClick={() => setActiveTab('visual')}
                  >
                    <Bug className="mr-2 h-4 w-4" />
                    Visual Recognition
                  </Button>
                  
                  <Button 
                    variant={activeTab === 'damage' ? 'default' : 'outline'} 
                    className={`justify-start ${activeTab === 'damage' ? 'bg-soil-600 hover:bg-soil-700' : ''}`}
                    onClick={() => setActiveTab('damage')}
                  >
                    <AlertCircle className="mr-2 h-4 w-4" />
                    Damage Patterns
                  </Button>
                  
                  <Button 
                    variant={activeTab === 'search' ? 'default' : 'outline'} 
                    className={`justify-start ${activeTab === 'search' ? 'bg-soil-600 hover:bg-soil-700' : ''}`}
                    onClick={() => setActiveTab('search')}
                  >
                    <SearchCheck className="mr-2 h-4 w-4" />
                    Search Database
                  </Button>
                </div>
                
                <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
                  <div className="flex items-start">
                    <Info className="h-5 w-5 text-amber-600 mr-3 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-amber-800">
                      For the most accurate identification, upload a clear image using our 
                      <a href="/upload" className="text-amber-900 underline font-medium ml-1">
                        pest upload tool
                      </a>.
                    </p>
                  </div>
                </div>
              </div>
              
              {activeTab === 'search' && (
                <div className="glass-card p-6 rounded-xl border border-soil-100">
                  <h3 className="text-lg font-medium mb-3">Search Pests</h3>
                  <div className="relative">
                    <input
                      type="text"
                      className="w-full border border-soil-200 rounded-lg px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-soil-500"
                      placeholder="Search pest name..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button className="absolute right-3 top-3 text-soil-500">
                      <SearchCheck size={20} />
                    </button>
                  </div>
                  <div className="mt-4 space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded text-soil-600" />
                      <span className="ml-2 text-sm">Show only crop-specific pests</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded text-soil-600" />
                      <span className="ml-2 text-sm">Show economically important pests</span>
                    </label>
                  </div>
                </div>
              )}
              
              {selectedPest && (
                <div className="glass-card p-6 rounded-xl border border-soil-100 bg-soil-50">
                  <h3 className="text-lg font-medium mb-3 flex items-center">
                    <Bug className="mr-2 h-5 w-5 text-soil-700" />
                    Selected Pest
                  </h3>
                  
                  {(() => {
                    const pest = commonPests.find(p => p.id === selectedPest);
                    return pest ? (
                      <div>
                        <p className="font-semibold text-soil-800">{pest.name}</p>
                        <p className="text-sm text-muted-foreground mb-3">{pest.description}</p>
                        <div className="flex justify-between items-center mt-4">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setSelectedPest(null)}
                          >
                            Clear
                          </Button>
                          <Button 
                            className="bg-soil-600 hover:bg-soil-700"
                            onClick={() => handleGetRecommendations(pest.name)}
                          >
                            Get Treatment Options
                          </Button>
                        </div>
                      </div>
                    ) : null;
                  })()}
                </div>
              )}
            </div>
            
            <div className="col-span-1 md:col-span-2">
              <div className="bg-white rounded-2xl shadow-glass-card p-8">
                {activeTab === 'visual' && (
                  <div>
                    <h2 className="text-xl font-semibold mb-6">Common Crop Pests</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {commonPests.map((pest) => (
                        <div 
                          key={pest.id} 
                          className={`border rounded-xl overflow-hidden transition-all hover:shadow-glass-card-hover cursor-pointer ${
                            selectedPest === pest.id ? 'border-soil-600 ring-2 ring-soil-200' : 'border-soil-100'
                          }`}
                          onClick={() => handlePestSelect(pest.id)}
                        >
                          <div className="relative">
                            <img src={pest.image} alt={pest.name} className="w-full aspect-video object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4">
                              <h3 className="text-white font-semibold text-lg">{pest.name}</h3>
                              <span className="text-white/90 text-sm">{pest.damageType}</span>
                            </div>
                          </div>
                          <div className="p-4">
                            <p className="text-sm text-muted-foreground">{pest.description}</p>
                            <div className="mt-3 flex justify-between">
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="text-soil-700"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  // Show details modal (not implemented)
                                  toast({
                                    title: "Pest Details",
                                    description: `Viewing detailed information about ${pest.name}`,
                                  });
                                }}
                              >
                                Details <ArrowRight className="ml-1 h-4 w-4" />
                              </Button>
                              
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleGetRecommendations(pest.name);
                                }}
                              >
                                Treat This Pest
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 flex justify-center">
                      <Button className="bg-soil-600 hover:bg-soil-700">
                        View All Pests <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
                
                {activeTab === 'damage' && (
                  <div>
                    <h2 className="text-xl font-semibold mb-6">Identify by Damage Pattern</h2>
                    <div className="bg-soil-50 rounded-xl p-6 mb-6">
                      <p className="text-soil-800">
                        Different pests leave distinctive damage patterns on plants. Select the type of damage you observe:
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                      <Button 
                        variant="outline" 
                        className="justify-start h-auto py-3 text-left"
                        onClick={() => {
                          toast({
                            title: "Damage Pattern Selected",
                            description: "Analyzing pests that cause chewed leaves...",
                          });
                          setTimeout(() => {
                            setActiveTab('visual');
                            toast({
                              title: "Analysis Complete",
                              description: "Likely pests: Japanese Beetle, Caterpillars",
                            });
                          }, 1500);
                        }}
                      >
                        <div>
                          <span className="font-medium block">Chewed Leaves</span>
                          <span className="text-sm text-muted-foreground">Irregular holes or notches in leaves</span>
                        </div>
                      </Button>
                      <Button 
                        variant="outline" 
                        className="justify-start h-auto py-3 text-left"
                        onClick={() => {
                          toast({
                            title: "Damage Pattern Selected",
                            description: "Analyzing pests that cause skeletonized leaves...",
                          });
                          setTimeout(() => {
                            setActiveTab('visual');
                            toast({
                              title: "Analysis Complete",
                              description: "Likely pests: Japanese Beetle",
                            });
                          }, 1500);
                        }}
                      >
                        <div>
                          <span className="font-medium block">Skeletonized Leaves</span>
                          <span className="text-sm text-muted-foreground">Leaf tissue eaten, leaving only veins</span>
                        </div>
                      </Button>
                      <Button 
                        variant="outline" 
                        className="justify-start h-auto py-3 text-left"
                        onClick={() => {
                          toast({
                            title: "Damage Pattern Selected",
                            description: "Analyzing pests that cause stippled leaves...",
                          });
                          setTimeout(() => {
                            setActiveTab('visual');
                            setSelectedPest(4); // Spider Mites
                            toast({
                              title: "Analysis Complete",
                              description: "Likely pests: Spider Mites, Aphids",
                            });
                          }, 1500);
                        }}
                      >
                        <div>
                          <span className="font-medium block">Stippled/Mottled Leaves</span>
                          <span className="text-sm text-muted-foreground">Small light dots or discoloration</span>
                        </div>
                      </Button>
                      <Button 
                        variant="outline" 
                        className="justify-start h-auto py-3 text-left"
                        onClick={() => {
                          toast({
                            title: "Damage Pattern Selected",
                            description: "Analyzing pests that cause rolled leaves...",
                          });
                          setTimeout(() => {
                            setActiveTab('visual');
                            setSelectedPest(1); // Aphids
                            toast({
                              title: "Analysis Complete",
                              description: "Likely pests: Aphids, Leaf Rollers",
                            });
                          }, 1500);
                        }}
                      >
                        <div>
                          <span className="font-medium block">Rolled/Curled Leaves</span>
                          <span className="text-sm text-muted-foreground">Leaves rolled or curled inward</span>
                        </div>
                      </Button>
                      <Button 
                        variant="outline" 
                        className="justify-start h-auto py-3 text-left"
                        onClick={() => {
                          toast({
                            title: "Damage Pattern Selected",
                            description: "Analyzing pests that cause bored stems/fruit...",
                          });
                          setTimeout(() => {
                            setActiveTab('visual');
                            setSelectedPest(2); // Corn Earworm
                            toast({
                              title: "Analysis Complete",
                              description: "Likely pests: Corn Earworm, Borers",
                            });
                          }, 1500);
                        }}
                      >
                        <div>
                          <span className="font-medium block">Bored Stems/Fruit</span>
                          <span className="text-sm text-muted-foreground">Holes bored into stems or fruit</span>
                        </div>
                      </Button>
                      <Button 
                        variant="outline" 
                        className="justify-start h-auto py-3 text-left"
                        onClick={() => {
                          toast({
                            title: "Damage Pattern Selected",
                            description: "Analyzing pests that cause wilting...",
                          });
                          setTimeout(() => {
                            setActiveTab('visual');
                            toast({
                              title: "Analysis Complete",
                              description: "Likely pests: Root-feeding insects, Stem borers",
                            });
                          }, 1500);
                        }}
                      >
                        <div>
                          <span className="font-medium block">Wilting Plants</span>
                          <span className="text-sm text-muted-foreground">Plants wilting despite adequate water</span>
                        </div>
                      </Button>
                    </div>
                    
                    <div className="rounded-xl overflow-hidden border border-soil-100">
                      <div className="p-4 bg-soil-100 text-soil-800">
                        <h3 className="font-semibold">Upload Damage Photos</h3>
                      </div>
                      <div className="p-6 flex flex-col items-center justify-center">
                        <ShieldCheck size={48} className="text-soil-300 mb-3" />
                        <p className="text-center text-muted-foreground mb-4">
                          For more accurate identification, upload photos of the plant damage
                        </p>
                        <Button 
                          className="bg-soil-600 hover:bg-soil-700"
                          onClick={() => navigate('/upload')}
                        >
                          Upload Damage Photos
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
                
                {activeTab === 'search' && (
                  <div>
                    <h2 className="text-xl font-semibold mb-6">Search Pest Database</h2>
                    
                    {searchQuery ? (
                      <div className="space-y-4">
                        {commonPests
                          .filter(pest => pest.name.toLowerCase().includes(searchQuery.toLowerCase()))
                          .map(pest => (
                            <div 
                              key={pest.id}
                              className="p-4 border border-soil-100 rounded-lg hover:bg-soil-50 cursor-pointer"
                              onClick={() => handlePestSelect(pest.id)}
                            >
                              <div className="flex items-center">
                                <div className="w-16 h-16 rounded bg-soil-100 overflow-hidden mr-4 flex-shrink-0">
                                  <img src={pest.image} alt={pest.name} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                  <h3 className="font-medium">{pest.name}</h3>
                                  <p className="text-sm text-muted-foreground">{pest.damageType}</p>
                                </div>
                              </div>
                            </div>
                          ))
                        }
                        
                        {commonPests.filter(pest => pest.name.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
                          <div className="text-center p-8">
                            <p className="text-muted-foreground">No pests found matching "{searchQuery}"</p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="min-h-[400px] flex flex-col items-center justify-center">
                        <div className="text-center max-w-md">
                          <SearchCheck size={64} className="mx-auto text-soil-300 mb-6" />
                          <h3 className="text-xl font-medium mb-2">Advanced Pest Search</h3>
                          <p className="text-muted-foreground mb-6">
                            Enter a pest name above to search our comprehensive database of agricultural pests
                          </p>
                          <Button className="bg-soil-600 hover:bg-soil-700">Browse All Pests</Button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="glass-card rounded-xl overflow-hidden">
            <div className="p-6 border-b border-soil-100 bg-soil-50">
              <h2 className="text-xl font-semibold">Need Expert Help?</h2>
            </div>
            <div className="p-6">
              <p className="text-muted-foreground mb-6">
                Our team of entomologists and pest management specialists can help with difficult identifications.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Button variant="outline">Contact Our Experts</Button>
                <Button 
                  variant="default" 
                  className="bg-soil-600 hover:bg-soil-700"
                  onClick={() => navigate('/feedback')}
                >
                  Join Farmer Community
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default IdentifyPage;
