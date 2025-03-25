
import React, { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Leaf, Star, Shield, BarChart3, Zap, Settings, Filter, ChevronDown,
  Droplet, CloudRain, Sun, Wind, ThermometerSun, Check, Bug
} from 'lucide-react';

// Sample recommendation data
const pesticideRecommendations = [
  {
    id: 1,
    name: "Eco-Guard Plus",
    type: "Organic",
    effectiveness: 4.5,
    safety: "High",
    targetPests: ["Aphids", "Whiteflies", "Spider Mites"],
    priceRange: "$$",
    application: "Spray",
    environmentalImpact: "Low",
    reviews: 128,
    image: "https://placehold.co/100x100/d0e4c0/2b5d2b?text=EG+"
  },
  {
    id: 2,
    name: "BioDefend",
    type: "Biological",
    effectiveness: 4.2,
    safety: "Very High",
    targetPests: ["Caterpillars", "Beetles", "Borers"],
    priceRange: "$$$",
    application: "Soil Treatment",
    environmentalImpact: "Very Low",
    reviews: 94,
    image: "https://placehold.co/100x100/d9e8f5/2b5d8c?text=BD"
  },
  {
    id: 3,
    name: "CropShield Ultra",
    type: "Synthetic",
    effectiveness: 4.8,
    safety: "Medium",
    targetPests: ["Grasshoppers", "Armyworms", "Thrips"],
    priceRange: "$$",
    application: "Spray",
    environmentalImpact: "Medium",
    reviews: 215,
    image: "https://placehold.co/100x100/f5e8d3/8c6d46?text=CS"
  },
  {
    id: 4,
    name: "NaturalGuard",
    type: "Organic",
    effectiveness: 3.9,
    safety: "Very High",
    targetPests: ["Aphids", "Mealybugs", "Scale Insects"],
    priceRange: "$",
    application: "Spray",
    environmentalImpact: "Very Low",
    reviews: 76,
    image: "https://placehold.co/100x100/e2f0d9/2a7221?text=NG"
  },
  {
    id: 5,
    name: "PowerProtect 500",
    type: "Synthetic",
    effectiveness: 4.9,
    safety: "Medium",
    targetPests: ["Beetles", "Weevils", "Borers"],
    priceRange: "$$$",
    application: "Granular",
    environmentalImpact: "Medium-High",
    reviews: 167,
    image: "https://placehold.co/100x100/f5d3d3/8c2b2b?text=PP"
  }
];

const RecommendationsPage = () => {
  const { toast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedPestType, setSelectedPestType] = useState('All');
  const [selectedProductType, setSelectedProductType] = useState('All');
  const [effectivenessFilter, setEffectivenessFilter] = useState('');
  const [environmentalImpact, setEnvironmentalImpact] = useState({
    lowImpact: false,
    beeFriendly: false,
    waterSafe: false
  });
  const [applicationMethod, setApplicationMethod] = useState({
    spray: false,
    granular: false,
    soilTreatment: false
  });
  const [activeTab, setActiveTab] = useState('recommended');
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  
  // Get pest information from URL parameters if coming from the Identify page
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const identifiedPest = params.get('pest');
    
    if (identifiedPest) {
      setSelectedPestType(identifiedPest);
      toast({
        title: "Pest Identified",
        description: `Showing recommendations for ${identifiedPest}`,
      });
    }
  }, [location.search, toast]);
  
  // Filter recommendations based on selected filters
  const filteredRecommendations = pesticideRecommendations.filter(product => {
    // Filter by pest type
    if (selectedPestType !== 'All' && !product.targetPests.includes(selectedPestType)) {
      return false;
    }
    
    // Filter by product type
    if (selectedProductType !== 'All' && product.type !== selectedProductType) {
      return false;
    }
    
    // Filter by environmental impact
    if (environmentalImpact.lowImpact && 
        !(product.environmentalImpact === 'Low' || product.environmentalImpact === 'Very Low')) {
      return false;
    }
    
    // Filter by application method
    if ((applicationMethod.spray && product.application !== 'Spray') || 
        (applicationMethod.granular && product.application !== 'Granular') || 
        (applicationMethod.soilTreatment && product.application !== 'Soil Treatment')) {
      if (applicationMethod.spray || applicationMethod.granular || applicationMethod.soilTreatment) {
        return false;
      }
    }
    
    return true;
  });

  // Apply filters
  const applyFilters = () => {
    toast({
      title: "Filters Applied",
      description: `Showing ${filteredRecommendations.length} matching products`,
    });
  };
  
  // Handler for viewing product details
  const viewProductDetails = (productId: number) => {
    setSelectedProduct(productId);
    // In a real application, this would navigate to a product detail page
    toast({
      title: "Product Details",
      description: "Viewing detailed information for this product",
    });
  };
  
  // Handler for submitting feedback
  const handleFeedbackClick = (productId: number) => {
    setSelectedProduct(productId);
    setShowFeedbackModal(true);
  };
  
  // Handler for submitting feedback and redirecting to feedback page
  const submitQuickFeedback = () => {
    const product = pesticideRecommendations.find(p => p.id === selectedProduct);
    if (product) {
      navigate(`/feedback?product=${product.name}`);
    }
  };
  
  // Handler for implementing recommendations
  const implementRecommendation = (productId: number) => {
    const product = pesticideRecommendations.find(p => p.id === productId);
    toast({
      title: "Implementation Guide",
      description: `Guide for implementing ${product?.name} has been sent to your email`,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-leaf-50 via-white to-leaf-50">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex justify-center items-center p-2 rounded-full bg-leaf-100 text-leaf-800 mb-4">
              <Leaf size={24} className="mr-2" />
              <span className="font-medium">Smart Recommendations</span>
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">Pest Control Solutions</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Find the most effective and environmentally responsible solutions for your specific pest challenges.
            </p>
            
            {selectedPestType !== 'All' && (
              <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full bg-leaf-200 text-leaf-800">
                <Bug size={16} className="mr-2" />
                <span className="font-medium">Targeting: {selectedPestType}</span>
              </div>
            )}
          </div>
          
          <Tabs defaultValue={activeTab} onValueChange={setActiveTab} className="mb-16">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8 gap-4">
              <TabsList className="bg-leaf-50">
                <TabsTrigger value="recommended" className="data-[state=active]:bg-leaf-600 data-[state=active]:text-white">
                  Recommended
                </TabsTrigger>
                <TabsTrigger value="organic" className="data-[state=active]:bg-leaf-600 data-[state=active]:text-white">
                  Organic
                </TabsTrigger>
                <TabsTrigger value="conventional" className="data-[state=active]:bg-leaf-600 data-[state=active]:text-white">
                  Conventional
                </TabsTrigger>
                <TabsTrigger value="integrated" className="data-[state=active]:bg-leaf-600 data-[state=active]:text-white">
                  IPM Solutions
                </TabsTrigger>
              </TabsList>
              
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" size="sm" className="flex items-center">
                  <Filter size={16} className="mr-2" />
                  Filters
                  <ChevronDown size={16} className="ml-2" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex items-center"
                  onClick={() => navigate('/identify')}
                >
                  <Bug size={16} className="mr-2" />
                  Identify New Pest
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="col-span-1 space-y-6">
                <div className="glass-card rounded-xl p-6 border border-leaf-100">
                  <h2 className="text-lg font-semibold mb-4 flex items-center">
                    <Zap size={18} className="mr-2 text-leaf-600" />
                    Refine Results
                  </h2>
                  
                  <div className="space-y-5">
                    <div>
                      <label className="text-sm font-medium block mb-2">Pest Type</label>
                      <select 
                        className="w-full rounded-md border border-leaf-200 p-2 focus:outline-none focus:ring-2 focus:ring-leaf-500"
                        value={selectedPestType}
                        onChange={(e) => setSelectedPestType(e.target.value)}
                      >
                        <option value="All">All Pests</option>
                        <option value="Aphids">Aphids</option>
                        <option value="Beetles">Beetles</option>
                        <option value="Caterpillars">Caterpillars</option>
                        <option value="Mites">Mites</option>
                        <option value="Thrips">Thrips</option>
                        <option value="Whiteflies">Whiteflies</option>
                        <option value="Mealybugs">Mealybugs</option>
                        <option value="Scale Insects">Scale Insects</option>
                        <option value="Borers">Borers</option>
                        <option value="Grasshoppers">Grasshoppers</option>
                        <option value="Armyworms">Armyworms</option>
                        <option value="Weevils">Weevils</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium block mb-2">Product Type</label>
                      <select 
                        className="w-full rounded-md border border-leaf-200 p-2 focus:outline-none focus:ring-2 focus:ring-leaf-500"
                        value={selectedProductType}
                        onChange={(e) => setSelectedProductType(e.target.value)}
                      >
                        <option value="All">All Types</option>
                        <option value="Organic">Organic</option>
                        <option value="Synthetic">Synthetic</option>
                        <option value="Biological">Biological</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium block mb-2">Effectiveness</label>
                      <select 
                        className="w-full rounded-md border border-leaf-200 p-2 focus:outline-none focus:ring-2 focus:ring-leaf-500"
                        value={effectivenessFilter}
                        onChange={(e) => setEffectivenessFilter(e.target.value)}
                      >
                        <option value="">Any Effectiveness</option>
                        <option value="high">High (4.5+)</option>
                        <option value="medium">Medium (3.5-4.4)</option>
                        <option value="low">Low (Below 3.5)</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium block mb-2">Environmental Impact</label>
                      <div className="space-y-2">
                        <label className="flex items-center">
                          <input 
                            type="checkbox" 
                            className="rounded text-leaf-600"
                            checked={environmentalImpact.lowImpact}
                            onChange={(e) => setEnvironmentalImpact({...environmentalImpact, lowImpact: e.target.checked})}
                          />
                          <span className="ml-2 text-sm">Low Impact Only</span>
                        </label>
                        <label className="flex items-center">
                          <input 
                            type="checkbox" 
                            className="rounded text-leaf-600"
                            checked={environmentalImpact.beeFriendly}
                            onChange={(e) => setEnvironmentalImpact({...environmentalImpact, beeFriendly: e.target.checked})}
                          />
                          <span className="ml-2 text-sm">Bee-Friendly</span>
                        </label>
                        <label className="flex items-center">
                          <input 
                            type="checkbox" 
                            className="rounded text-leaf-600"
                            checked={environmentalImpact.waterSafe}
                            onChange={(e) => setEnvironmentalImpact({...environmentalImpact, waterSafe: e.target.checked})}
                          />
                          <span className="ml-2 text-sm">Water Safe</span>
                        </label>
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium block mb-2">Application Method</label>
                      <div className="space-y-2">
                        <label className="flex items-center">
                          <input 
                            type="checkbox" 
                            className="rounded text-leaf-600"
                            checked={applicationMethod.spray}
                            onChange={(e) => setApplicationMethod({...applicationMethod, spray: e.target.checked})}
                          />
                          <span className="ml-2 text-sm">Spray</span>
                        </label>
                        <label className="flex items-center">
                          <input 
                            type="checkbox" 
                            className="rounded text-leaf-600"
                            checked={applicationMethod.granular}
                            onChange={(e) => setApplicationMethod({...applicationMethod, granular: e.target.checked})}
                          />
                          <span className="ml-2 text-sm">Granular</span>
                        </label>
                        <label className="flex items-center">
                          <input 
                            type="checkbox" 
                            className="rounded text-leaf-600"
                            checked={applicationMethod.soilTreatment}
                            onChange={(e) => setApplicationMethod({...applicationMethod, soilTreatment: e.target.checked})}
                          />
                          <span className="ml-2 text-sm">Soil Treatment</span>
                        </label>
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full bg-leaf-600 hover:bg-leaf-700"
                      onClick={applyFilters}
                    >
                      Apply Filters
                    </Button>
                  </div>
                </div>
                
                <div className="glass-card rounded-xl p-6 border border-leaf-100">
                  <h2 className="text-lg font-semibold mb-4 flex items-center">
                    <ThermometerSun size={18} className="mr-2 text-leaf-600" />
                    Weather Considerations
                  </h2>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-leaf-50 rounded-lg">
                      <div className="flex items-center">
                        <Sun className="text-amber-500 mr-3" size={20} />
                        <span>Temperature</span>
                      </div>
                      <span className="font-medium">75°F</span>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-leaf-50 rounded-lg">
                      <div className="flex items-center">
                        <Droplet className="text-sky-500 mr-3" size={20} />
                        <span>Humidity</span>
                      </div>
                      <span className="font-medium">65%</span>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-leaf-50 rounded-lg">
                      <div className="flex items-center">
                        <CloudRain className="text-blue-500 mr-3" size={20} />
                        <span>Precipitation</span>
                      </div>
                      <span className="font-medium">0% chance</span>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-leaf-50 rounded-lg">
                      <div className="flex items-center">
                        <Wind className="text-slate-500 mr-3" size={20} />
                        <span>Wind</span>
                      </div>
                      <span className="font-medium">5 mph NE</span>
                    </div>
                    
                    <p className="text-sm text-muted-foreground">
                      Current conditions are <span className="text-leaf-700 font-medium">favorable</span> for most pesticide applications.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="col-span-1 md:col-span-2">
                <TabsContent value="recommended" className="mt-0">
                  <div className="bg-white rounded-2xl shadow-glass-card overflow-hidden">
                    <div className="p-6 bg-leaf-50 border-b border-leaf-100">
                      <h2 className="text-xl font-semibold">Recommended Solutions</h2>
                      <p className="text-muted-foreground">
                        Tailored recommendations based on your pest identification
                      </p>
                    </div>
                    
                    {filteredRecommendations.length === 0 ? (
                      <div className="p-12 text-center">
                        <Bug size={48} className="mx-auto text-leaf-300 mb-4" />
                        <h3 className="text-xl font-medium mb-2">No Matching Products</h3>
                        <p className="text-muted-foreground mb-4">
                          No products match your current filter selections.
                        </p>
                        <Button 
                          variant="outline" 
                          onClick={() => {
                            setSelectedPestType('All');
                            setSelectedProductType('All');
                            setEffectivenessFilter('');
                            setEnvironmentalImpact({lowImpact: false, beeFriendly: false, waterSafe: false});
                            setApplicationMethod({spray: false, granular: false, soilTreatment: false});
                            toast({
                              title: "Filters Reset",
                              description: "All filters have been cleared",
                            });
                          }}
                        >
                          Reset Filters
                        </Button>
                      </div>
                    ) : (
                      <div className="divide-y divide-leaf-100">
                        {filteredRecommendations.map((product) => (
                          <div key={product.id} className="p-6 flex flex-col sm:flex-row items-start gap-6 hover:bg-leaf-50/50 transition-colors">
                            <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                            </div>
                            
                            <div className="flex-grow">
                              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                                <h3 className="text-lg font-semibold">{product.name}</h3>
                                <div className="flex items-center">
                                  <div className="flex">
                                    {[...Array(5)].map((_, i) => (
                                      <Star 
                                        key={i} 
                                        size={16} 
                                        className={i < Math.floor(product.effectiveness) 
                                          ? "fill-amber-400 text-amber-400" 
                                          : i + 0.5 <= product.effectiveness 
                                            ? "fill-amber-400/50 text-amber-400" 
                                            : "text-gray-300"} 
                                      />
                                    ))}
                                  </div>
                                  <span className="text-sm text-muted-foreground ml-2">
                                    ({product.reviews} reviews)
                                  </span>
                                </div>
                              </div>
                              
                              <div className="flex flex-wrap gap-2 mb-3">
                                <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                                  product.type === 'Organic' 
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                                    : product.type === 'Biological'
                                      ? 'bg-blue-50 text-blue-700 border-blue-200' 
                                      : 'bg-purple-50 text-purple-700 border-purple-200'
                                }`}>
                                  {product.type}
                                </span>
                                
                                <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                                  product.environmentalImpact === 'Low' || product.environmentalImpact === 'Very Low'
                                    ? 'bg-green-50 text-green-700 border-green-200' 
                                    : product.environmentalImpact === 'Medium'
                                      ? 'bg-yellow-50 text-yellow-700 border-yellow-200' 
                                      : 'bg-red-50 text-red-700 border-red-200'
                                }`}>
                                  {product.environmentalImpact} Impact
                                </span>
                                
                                <span className="inline-flex items-center rounded-full bg-gray-50 px-2.5 py-0.5 text-xs font-semibold text-gray-700 border border-gray-200">
                                  {product.application}
                                </span>
                                
                                <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 border border-blue-200">
                                  {product.priceRange}
                                </span>
                              </div>
                              
                              <p className="text-sm text-muted-foreground mb-3">
                                Effective against: {product.targetPests.join(", ")}
                              </p>
                              
                              <div className="flex flex-wrap gap-3 mt-3">
                                <Button 
                                  size="sm" 
                                  className="bg-leaf-600 hover:bg-leaf-700"
                                  onClick={() => viewProductDetails(product.id)}
                                >
                                  View Details
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => implementRecommendation(product.id)}
                                >
                                  Implementation Guide
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="ghost" 
                                  className="text-leaf-700"
                                  onClick={() => handleFeedbackClick(product.id)}
                                >
                                  Share Feedback
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    <div className="p-4 bg-leaf-50 border-t border-leaf-100 flex justify-between items-center">
                      <p className="text-sm text-muted-foreground">
                        Showing {filteredRecommendations.length} of {pesticideRecommendations.length} recommended products
                      </p>
                      <Button variant="outline" size="sm">
                        Load More
                      </Button>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="organic" className="mt-0">
                  <div className="bg-white rounded-2xl shadow-glass-card p-8 flex flex-col items-center justify-center min-h-[400px]">
                    <Shield size={64} className="text-leaf-300 mb-6" />
                    <h3 className="text-xl font-medium mb-2">Organic Solutions</h3>
                    <p className="text-center text-muted-foreground mb-6 max-w-md">
                      Environmentally friendly pest control solutions that are safe for beneficial insects and wildlife
                    </p>
                    <Button 
                      className="bg-leaf-600 hover:bg-leaf-700"
                      onClick={() => {
                        setSelectedProductType('Organic');
                        setActiveTab('recommended');
                        toast({
                          title: "Product Type Selected",
                          description: "Filtered to show only organic products",
                        });
                      }}
                    >
                      Browse Organic Products
                    </Button>
                  </div>
                </TabsContent>
                
                <TabsContent value="conventional" className="mt-0">
                  <div className="bg-white rounded-2xl shadow-glass-card p-8 flex flex-col items-center justify-center min-h-[400px]">
                    <Zap size={64} className="text-leaf-300 mb-6" />
                    <h3 className="text-xl font-medium mb-2">Conventional Solutions</h3>
                    <p className="text-center text-muted-foreground mb-6 max-w-md">
                      Traditional chemical solutions for rapid and effective pest control
                    </p>
                    <Button 
                      className="bg-leaf-600 hover:bg-leaf-700"
                      onClick={() => {
                        setSelectedProductType('Synthetic');
                        setActiveTab('recommended');
                        toast({
                          title: "Product Type Selected",
                          description: "Filtered to show only conventional products",
                        });
                      }}
                    >
                      Browse Conventional Products
                    </Button>
                  </div>
                </TabsContent>
                
                <TabsContent value="integrated" className="mt-0">
                  <div className="bg-white rounded-2xl shadow-glass-card p-8 flex flex-col items-center justify-center min-h-[400px]">
                    <BarChart3 size={64} className="text-leaf-300 mb-6" />
                    <h3 className="text-xl font-medium mb-2">Integrated Pest Management</h3>
                    <p className="text-center text-muted-foreground mb-6 max-w-md">
                      Holistic approach combining multiple strategies for sustainable long-term pest control
                    </p>
                    <Button 
                      className="bg-leaf-600 hover:bg-leaf-700"
                      onClick={() => {
                        setSelectedProductType('Biological');
                        setActiveTab('recommended');
                        toast({
                          title: "Product Type Selected",
                          description: "Filtered to show biological IPM solutions",
                        });
                      }}
                    >
                      Learn About IPM Solutions
                    </Button>
                  </div>
                </TabsContent>
              </div>
            </div>
          </Tabs>
          
          <div className="bg-gradient-to-br from-leaf-100 to-leaf-50 rounded-2xl p-8 mb-12">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold mb-6 text-center">How We Make Recommendations</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-5 text-center">
                  <div className="w-12 h-12 bg-leaf-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Bug className="text-leaf-700" size={24} />
                  </div>
                  <h3 className="font-semibold mb-2">Pest Analysis</h3>
                  <p className="text-sm text-muted-foreground">
                    Our AI identifies specific pest species and their vulnerability patterns
                  </p>
                </div>
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-5 text-center">
                  <div className="w-12 h-12 bg-leaf-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="text-leaf-700" size={24} />
                  </div>
                  <h3 className="font-semibold mb-2">Effectiveness Data</h3>
                  <p className="text-sm text-muted-foreground">
                    We analyze results from thousands of field trials and farmer reports
                  </p>
                </div>
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-5 text-center">
                  <div className="w-12 h-12 bg-leaf-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="text-leaf-700" size={24} />
                  </div>
                  <h3 className="font-semibold mb-2">Environmental Impact</h3>
                  <p className="text-sm text-muted-foreground">
                    Products are rated based on their effects on beneficial insects and ecosystems
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="glass-card rounded-xl overflow-hidden">
            <div className="p-6 bg-leaf-50 border-b border-leaf-100">
              <h2 className="text-xl font-semibold">Implementation Guide</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-leaf-100 text-leaf-800 rounded-full w-8 h-8 flex items-center justify-center mt-0.5 mr-4 flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Read Product Labels Carefully</h3>
                    <p className="text-sm text-muted-foreground">
                      Always follow manufacturer instructions for mixing, application rates, and safety precautions.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-leaf-100 text-leaf-800 rounded-full w-8 h-8 flex items-center justify-center mt-0.5 mr-4 flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Time Applications Appropriately</h3>
                    <p className="text-sm text-muted-foreground">
                      Apply products during pest vulnerable stages and favorable weather conditions.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-leaf-100 text-leaf-800 rounded-full w-8 h-8 flex items-center justify-center mt-0.5 mr-4 flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Use Proper Equipment</h3>
                    <p className="text-sm text-muted-foreground">
                      Ensure spray equipment is calibrated correctly and maintained properly.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-leaf-100 text-leaf-800 rounded-full w-8 h-8 flex items-center justify-center mt-0.5 mr-4 flex-shrink-0">
                    4
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Monitor Results</h3>
                    <p className="text-sm text-muted-foreground">
                      Track efficacy and report your experience to help improve future recommendations.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex justify-center">
                <Button variant="outline" className="mr-3">
                  Download Full Guide
                </Button>
                <Button 
                  className="bg-leaf-600 hover:bg-leaf-700"
                  onClick={() => navigate('/feedback')}
                >
                  Share Your Experience
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      {/* Quick Feedback Modal */}
      {showFeedbackModal && selectedProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-semibold mb-4">
              Share Your Experience
            </h3>
            <p className="text-muted-foreground mb-4">
              Have you used {pesticideRecommendations.find(p => p.id === selectedProduct)?.name}? 
              We'd love to hear about your experience.
            </p>
            <div className="flex gap-4 mt-6">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setShowFeedbackModal(false)}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1 bg-leaf-600 hover:bg-leaf-700"
                onClick={submitQuickFeedback}
              >
                Leave Feedback
              </Button>
            </div>
          </div>
        </div>
      )}
      
      <Footer />
    </div>
  );
};

export default RecommendationsPage;
