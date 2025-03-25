
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FeedbackForm from '../components/FeedbackForm';
import { Button } from '@/components/ui/button';
import { 
  MessageSquare, Star, ChevronRight, Star as StarIcon, ThumbsUp, 
  ThumbsDown, Check, Image, HelpCircle, Users
} from 'lucide-react';

// Sample recent reviews
const recentReviews = [
  {
    id: 1,
    user: "Emily Johnson",
    pesticide: "EcoGuard Plus",
    pest: "Aphids",
    rating: 5,
    comment: "Worked amazingly well on our apple orchard. Saw results within 24 hours and very minimal environmental impact.",
    helpful: 28,
    date: "2 days ago"
  },
  {
    id: 2,
    user: "Michael Rodriguez",
    pesticide: "BioDefend",
    pest: "Corn Borers",
    rating: 4,
    comment: "Good results but took about a week to see full effect. Very safe for beneficial insects though.",
    helpful: 15,
    date: "4 days ago"
  },
  {
    id: 3,
    user: "Sarah Chen",
    pesticide: "CropShield Ultra",
    pest: "Japanese Beetles",
    rating: 3,
    comment: "Mixed results. Worked well initially but had to reapply after heavy rain.",
    helpful: 7,
    date: "1 week ago"
  }
];

const FeedbackPage = () => {
  const { toast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  
  const handleFeedbackSuccess = () => {
    setFeedbackSubmitted(true);
    // Scroll to top
    window.scrollTo(0, 0);
  };
  
  // Handler for marking feedback as helpful
  const markHelpful = (reviewId: number) => {
    toast({
      title: "Feedback Helpful",
      description: "Thank you for marking this review as helpful",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-amber-50 to-white">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex justify-center items-center p-2 rounded-full bg-amber-100 text-amber-800 mb-4">
              <MessageSquare size={24} className="mr-2" />
              <span className="font-medium">Community Feedback</span>
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">Share Your Experience</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Help other farmers by sharing your experiences with different pest control solutions.
            </p>
          </div>
          
          {feedbackSubmitted ? (
            <div className="max-w-2xl mx-auto mb-12">
              <div className="glass-card rounded-xl p-8 text-center bg-amber-50">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="h-8 w-8 text-amber-600" />
                </div>
                <h2 className="text-2xl font-bold mb-4">Thank You for Your Feedback!</h2>
                <p className="text-muted-foreground mb-6">
                  Your insights help the farming community make better decisions and improve our recommendations.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button 
                    className="bg-amber-600 hover:bg-amber-700"
                    onClick={() => navigate('/recommendations')}
                  >
                    Explore Recommendations
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => setFeedbackSubmitted(false)}
                  >
                    Submit Another Review
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
              <div className="glass-card rounded-xl overflow-hidden shadow-glass-card">
                <div className="p-6 bg-amber-50 border-b border-amber-100">
                  <h2 className="text-xl font-semibold">Submit Your Feedback</h2>
                  <p className="text-muted-foreground">
                    Your insights help other farmers make informed decisions
                  </p>
                </div>
                
                <div className="p-6">
                  <FeedbackForm onSubmitSuccess={handleFeedbackSuccess} />
                </div>
              </div>
              
              <div>
                <div className="glass-card rounded-xl overflow-hidden shadow-glass-card mb-8">
                  <div className="p-6 bg-amber-50 border-b border-amber-100">
                    <h2 className="text-xl font-semibold">Recent Community Feedback</h2>
                  </div>
                  
                  <div className="divide-y divide-amber-100">
                    {recentReviews.map((review) => (
                      <div key={review.id} className="p-6 hover:bg-amber-50/50 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-medium">{review.user}</span>
                          <span className="text-sm text-muted-foreground">{review.date}</span>
                        </div>
                        
                        <div className="mb-2">
                          <span className="bg-amber-100 text-amber-800 rounded-full px-2 py-0.5 text-xs font-medium mr-2">
                            {review.pesticide}
                          </span>
                          <span className="bg-blue-100 text-blue-800 rounded-full px-2 py-0.5 text-xs font-medium">
                            {review.pest}
                          </span>
                        </div>
                        
                        <div className="flex mb-3">
                          {[...Array(5)].map((_, i) => (
                            <StarIcon 
                              key={i} 
                              className={`h-4 w-4 ${
                                i < review.rating ? "text-amber-400 fill-amber-400" : "text-gray-300"
                              }`} 
                            />
                          ))}
                        </div>
                        
                        <p className="text-sm text-muted-foreground mb-3">
                          {review.comment}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center text-sm text-muted-foreground">
                            <span>{review.helpful} farmers found this helpful</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="h-8"
                              onClick={() => markHelpful(review.id)}
                            >
                              <ThumbsUp className="h-4 w-4 mr-1" /> Helpful
                            </Button>
                            <Button variant="ghost" size="sm" className="h-8">
                              <ThumbsDown className="h-4 w-4 mr-1" /> Not Helpful
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="p-4 bg-amber-50 border-t border-amber-100 flex justify-center">
                    <Button 
                      variant="outline"
                      onClick={() => {
                        toast({
                          title: "All Reviews",
                          description: "Loading complete review database",
                        });
                      }}
                    >
                      View All Reviews
                    </Button>
                  </div>
                </div>
                
                <div className="glass-card rounded-xl p-6">
                  <h2 className="text-lg font-semibold mb-4 flex items-center">
                    <HelpCircle size={18} className="mr-2 text-amber-600" />
                    Why Your Feedback Matters
                  </h2>
                  
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <div className="p-2 rounded-full bg-amber-100 text-amber-800 mr-3 flex-shrink-0">
                        <Check size={16} />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Helps other farmers choose effective solutions for similar pest problems
                      </p>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="p-2 rounded-full bg-amber-100 text-amber-800 mr-3 flex-shrink-0">
                        <Check size={16} />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Improves our AI recommendations with real-world data
                      </p>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="p-2 rounded-full bg-amber-100 text-amber-800 mr-3 flex-shrink-0">
                        <Check size={16} />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Identifies regional variations in pesticide effectiveness
                      </p>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="p-2 rounded-full bg-amber-100 text-amber-800 mr-3 flex-shrink-0">
                        <Check size={16} />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Builds a knowledge base of sustainable farming practices
                      </p>
                    </div>
                  </div>
                  
                  <div className="mt-6 flex justify-between items-center">
                    <div className="flex items-center space-x-1">
                      <Users className="h-5 w-5 text-amber-600" />
                      <span className="text-sm font-medium text-amber-800">
                        Join 2,458 farmers sharing their insights
                      </span>
                    </div>
                    <Button variant="link" className="text-amber-700 p-0">
                      Learn More <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div className="bg-gradient-to-b from-amber-100 to-amber-50 rounded-2xl overflow-hidden shadow-glass-card mb-8">
            <div className="p-8 md:p-12 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Participate in Our Research</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join our agricultural research program to test new eco-friendly pest control methods 
                and contribute to the future of sustainable farming.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button 
                  className="bg-amber-600 hover:bg-amber-700 px-6"
                  onClick={() => {
                    toast({
                      title: "Research Program",
                      description: "Thank you for your interest! We'll contact you with details.",
                    });
                  }}
                >
                  Join Research Program
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => {
                    toast({
                      title: "Research Information",
                      description: "Loading detailed information about our research program",
                    });
                  }}
                >
                  Learn More
                </Button>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card rounded-xl p-6 text-center border border-amber-100">
              <div className="rounded-full bg-amber-100 w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <Star className="text-amber-700" />
              </div>
              <h3 className="font-semibold mb-2">Rate Products</h3>
              <p className="text-sm text-muted-foreground">
                Share your experiences with different pest control solutions
              </p>
            </div>
            
            <div className="glass-card rounded-xl p-6 text-center border border-amber-100">
              <div className="rounded-full bg-amber-100 w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="text-amber-700" />
              </div>
              <h3 className="font-semibold mb-2">Discuss Techniques</h3>
              <p className="text-sm text-muted-foreground">
                Exchange application methods and best practices with other farmers
              </p>
            </div>
            
            <div className="glass-card rounded-xl p-6 text-center border border-amber-100">
              <div className="rounded-full bg-amber-100 w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <Users className="text-amber-700" />
              </div>
              <h3 className="font-semibold mb-2">Join Community</h3>
              <p className="text-sm text-muted-foreground">
                Connect with farmers facing similar pest challenges in your region
              </p>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default FeedbackPage;
