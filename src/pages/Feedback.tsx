
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '@/components/ui/button';
import { 
  MessageSquare, Star, ChevronRight, Star as StarIcon, ThumbsUp, 
  ThumbsDown, Check, Image, Send, HelpCircle, Users
} from 'lucide-react';

const FeedbackPage = () => {
  const { toast } = useToast();
  const [rating, setRating] = useState<number>(0);
  const [hoveredRating, setHoveredRating] = useState<number>(0);
  const [comment, setComment] = useState<string>('');
  const [pesticide, setPesticide] = useState<string>('');
  const [targetPest, setTargetPest] = useState<string>('');
  const [effectiveness, setEffectiveness] = useState<string>('');
  const [attachments, setAttachments] = useState<File[]>([]);
  
  const handleRatingChange = (newRating: number) => {
    setRating(newRating);
  };
  
  const handleMouseEnter = (index: number) => {
    setHoveredRating(index);
  };
  
  const handleMouseLeave = () => {
    setHoveredRating(0);
  };
  
  const handleAttachmentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setAttachments(Array.from(e.target.files));
    }
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!pesticide || !targetPest || !effectiveness || rating === 0) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields and provide a rating.",
        variant: "destructive"
      });
      return;
    }
    
    // Here you would normally submit the form data to your backend
    toast({
      title: "Feedback submitted!",
      description: "Thank you for sharing your experience with the community.",
      variant: "default"
    });
    
    // Reset form
    setRating(0);
    setComment('');
    setPesticide('');
    setTargetPest('');
    setEffectiveness('');
    setAttachments([]);
  };
  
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
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div className="glass-card rounded-xl overflow-hidden shadow-glass-card">
              <div className="p-6 bg-amber-50 border-b border-amber-100">
                <h2 className="text-xl font-semibold">Submit Your Feedback</h2>
                <p className="text-muted-foreground">
                  Your insights help other farmers make informed decisions
                </p>
              </div>
              
              <div className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Pesticide/Solution Used <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      className="w-full rounded-md border border-amber-200 p-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      placeholder="E.g., EcoGuard Plus, BioDefend, etc."
                      value={pesticide}
                      onChange={(e) => setPesticide(e.target.value)}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Target Pest <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      className="w-full rounded-md border border-amber-200 p-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      placeholder="E.g., Aphids, Japanese Beetles, etc."
                      value={targetPest}
                      onChange={(e) => setTargetPest(e.target.value)}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Effectiveness <span className="text-red-500">*</span>
                    </label>
                    <select
                      className="w-full rounded-md border border-amber-200 p-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      value={effectiveness}
                      onChange={(e) => setEffectiveness(e.target.value)}
                      required
                    >
                      <option value="">Select effectiveness</option>
                      <option value="excellent">Excellent (90-100% control)</option>
                      <option value="good">Good (70-90% control)</option>
                      <option value="moderate">Moderate (40-70% control)</option>
                      <option value="poor">Poor (10-40% control)</option>
                      <option value="ineffective">Ineffective (0-10% control)</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Overall Rating <span className="text-red-500">*</span>
                    </label>
                    <div className="flex items-center space-x-1">
                      {[1, 2, 3, 4, 5].map((index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => handleRatingChange(index)}
                          onMouseEnter={() => handleMouseEnter(index)}
                          onMouseLeave={handleMouseLeave}
                          className="text-2xl focus:outline-none"
                        >
                          <Star 
                            className={`h-8 w-8 ${
                              index <= (hoveredRating || rating) 
                                ? "text-amber-400 fill-amber-400" 
                                : "text-gray-300"
                            }`} 
                          />
                        </button>
                      ))}
                      {rating > 0 && (
                        <span className="ml-2 text-amber-600 font-medium">
                          {rating === 5 ? "Excellent" : 
                           rating === 4 ? "Very Good" : 
                           rating === 3 ? "Good" : 
                           rating === 2 ? "Fair" : "Poor"}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Your Experience
                    </label>
                    <textarea
                      className="w-full rounded-md border border-amber-200 p-3 focus:outline-none focus:ring-2 focus:ring-amber-500 min-h-[120px]"
                      placeholder="Describe your experience with this solution. What worked well? Any challenges?"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Add Photos (Optional)
                    </label>
                    <div className="border border-dashed border-amber-200 rounded-md p-4 text-center">
                      <div className="flex items-center justify-center mb-3">
                        <Image className="w-6 h-6 text-amber-500" />
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Upload before/after photos or images showing results
                      </p>
                      <Button variant="outline" size="sm" className="relative overflow-hidden">
                        <input
                          type="file"
                          multiple
                          className="absolute inset-0 cursor-pointer opacity-0"
                          onChange={handleAttachmentChange}
                          accept="image/*"
                        />
                        Choose Files
                      </Button>
                      {attachments.length > 0 && (
                        <div className="mt-2 text-sm text-amber-600">
                          {attachments.length} file(s) selected
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="pt-4">
                    <Button 
                      type="submit" 
                      className="w-full bg-amber-600 hover:bg-amber-700"
                    >
                      <Send className="mr-2 h-4 w-4" />
                      Submit Feedback
                    </Button>
                  </div>
                </form>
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
                          <Button variant="ghost" size="sm" className="h-8">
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
                  <Button variant="outline">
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
          
          <div className="bg-gradient-to-b from-amber-100 to-amber-50 rounded-2xl overflow-hidden shadow-glass-card mb-8">
            <div className="p-8 md:p-12 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Participate in Our Research</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join our agricultural research program to test new eco-friendly pest control methods 
                and contribute to the future of sustainable farming.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button className="bg-amber-600 hover:bg-amber-700 px-6">
                  Join Research Program
                </Button>
                <Button variant="outline">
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
