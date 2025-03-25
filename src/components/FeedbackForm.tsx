
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { 
  Star, Image, Send, MessageSquare
} from 'lucide-react';

interface FeedbackFormProps {
  onSubmitSuccess?: () => void;
}

const FeedbackForm: React.FC<FeedbackFormProps> = ({ onSubmitSuccess }) => {
  const { toast } = useToast();
  const location = useLocation();
  
  const [rating, setRating] = useState<number>(0);
  const [hoveredRating, setHoveredRating] = useState<number>(0);
  const [comment, setComment] = useState<string>('');
  const [pesticide, setPesticide] = useState<string>('');
  const [targetPest, setTargetPest] = useState<string>('');
  const [effectiveness, setEffectiveness] = useState<string>('');
  const [attachments, setAttachments] = useState<File[]>([]);
  
  // Get product information from URL parameters if coming from the Recommendations page
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const recommendedProduct = params.get('product');
    const identifiedPest = params.get('pest');
    
    if (recommendedProduct) {
      setPesticide(recommendedProduct);
      toast({
        title: "Product Pre-selected",
        description: `Providing feedback for ${recommendedProduct}`,
      });
    }
    
    if (identifiedPest) {
      setTargetPest(identifiedPest);
    }
  }, [location.search, toast]);
  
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
    
    // Call the success callback if provided
    if (onSubmitSuccess) {
      onSubmitSuccess();
    }
  };

  return (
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
  );
};

export default FeedbackForm;
