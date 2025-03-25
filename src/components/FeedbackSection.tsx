
import { MessageSquare, Users, TrendingUp, ThumbsUp, Edit, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeedbackSection = () => {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="section-heading">Community-Powered Insights</h2>
          <p className="section-subheading">
            Share your experiences and benefit from the collective wisdom of farmers worldwide. Together, 
            we're building a more effective and sustainable approach to pest management.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 glass-card rounded-2xl shadow-glass-card overflow-hidden">
            <div className="p-8">
              <h3 className="text-xl font-semibold mb-6">Why Your Feedback Matters</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex gap-4">
                  <div className="p-2 rounded-full bg-sky-100 text-sky-700 h-fit mt-1">
                    <MessageSquare size={18} />
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Share Real-World Results</h4>
                    <p className="text-sm text-muted-foreground">
                      Your practical experiences help other farmers make informed decisions about 
                      pest management strategies.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="p-2 rounded-full bg-purple-100 text-purple-700 h-fit mt-1">
                    <Users size={18} />
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Build a Knowledge Network</h4>
                    <p className="text-sm text-muted-foreground">
                      Contribute to a growing global network of agricultural knowledge and 
                      sustainable farming practices.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="p-2 rounded-full bg-amber-100 text-amber-700 h-fit mt-1">
                    <TrendingUp size={18} />
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Improve Our Recommendations</h4>
                    <p className="text-sm text-muted-foreground">
                      Your feedback directly enhances our AI's ability to provide more accurate and 
                      effective pesticide recommendations.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="p-2 rounded-full bg-emerald-100 text-emerald-700 h-fit mt-1">
                    <ThumbsUp size={18} />
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Promote Sustainable Solutions</h4>
                    <p className="text-sm text-muted-foreground">
                      Help highlight eco-friendly pesticides that work, promoting more sustainable 
                      agricultural practices globally.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex justify-center">
                <Link to="/feedback" className="btn-primary flex items-center">
                  <Edit className="mr-2 h-4 w-4" /> Share Your Experience
                </Link>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card rounded-2xl p-6 bg-gradient-to-br from-white to-sky-50">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-medium">Recent Farmer Insights</h3>
                <Link to="/reviews" className="text-sky-600 text-sm font-medium flex items-center hover:underline">
                  View All <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </div>
              
              <div className="space-y-4">
                {feedbackItems.map((item, index) => (
                  <div key={index} className="p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                    <div className="flex justify-between mb-2">
                      <div className="flex items-center">
                        <div className="w-6 h-6 rounded-full bg-sky-100 flex items-center justify-center text-sky-700 text-xs font-medium">
                          {item.initials}
                        </div>
                        <span className="ml-2 text-sm font-medium">{item.name}</span>
                      </div>
                      <div className="flex">
                        {Array(item.rating).fill(0).map((_, i) => (
                          <StarIcon key={i} filled />
                        ))}
                        {Array(5 - item.rating).fill(0).map((_, i) => (
                          <StarIcon key={i} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.comment}</p>
                    <div className="mt-2 flex justify-between items-center">
                      <span className="text-xs text-muted-foreground">{item.pesticide}</span>
                      <span className="text-xs text-muted-foreground">{item.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const StarIcon = ({ filled }: { filled?: boolean }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={filled ? "text-amber-400" : "text-gray-300"}
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
};

const feedbackItems = [
  {
    name: "Maria Rodriguez",
    initials: "MR",
    rating: 5,
    comment: "Neem oil worked perfectly for controlling aphids on my organic tomatoes. Highly recommend!",
    pesticide: "Neem Oil Extract",
    date: "2 days ago"
  },
  {
    name: "David Chen",
    initials: "DC",
    rating: 4,
    comment: "Beneficial nematodes effectively controlled root pests in my potato crop with no chemical residue.",
    pesticide: "Beneficial Nematodes",
    date: "1 week ago"
  },
  {
    name: "Sarah Johnson",
    initials: "SJ",
    rating: 3,
    comment: "Diatomaceous earth worked for beetle control but required multiple applications after rain.",
    pesticide: "Diatomaceous Earth",
    date: "2 weeks ago"
  }
];

export default FeedbackSection;
