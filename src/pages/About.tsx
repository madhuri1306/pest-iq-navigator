
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ChevronRight, Leaf, BarChart, Users, Microscope, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-white to-leaf-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight mb-6">
              About PestIQ
            </h1>
            <p className="text-xl text-muted-foreground">
              Revolutionizing pest management through AI technology and community-driven insights
            </p>
          </div>
        </div>
      </section>
      
      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground mb-6">
                At PestIQ, we're on a mission to transform insect pest management in agriculture through 
                innovative technology and collaborative insights. We believe that sustainable farming 
                practices are the future, and effective pest control is a critical component of this vision.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                By combining advanced AI algorithms with real-world farmer experiences, we're creating a 
                platform that not only identifies pests accurately but also recommends the most effective 
                and environmentally responsible solutions.
              </p>
              <p className="text-lg text-muted-foreground">
                Our goal is to empower farmers worldwide with the tools and knowledge they need to protect 
                their crops while minimizing environmental impact and maximizing yields.
              </p>
            </div>
            <div>
              <div className="relative aspect-video overflow-hidden rounded-2xl shadow-glass-card">
                <div className="absolute inset-0 bg-gradient-to-br from-leaf-500 to-leaf-600 opacity-90"></div>
                <div className="absolute inset-0 p-12 flex flex-col justify-center items-center text-white text-center">
                  <Leaf size={48} className="mb-6 opacity-80" />
                  <h3 className="text-2xl font-bold mb-4">Sustainable Agriculture</h3>
                  <p className="text-lg opacity-90">
                    We're committed to supporting sustainable farming practices through intelligent pest management solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Technology Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Technology</h2>
            <p className="text-lg text-muted-foreground">
              PestIQ leverages cutting-edge AI and machine learning technologies to revolutionize 
              how farmers identify and manage insect pests.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card rounded-2xl p-6">
              <div className="p-3 rounded-xl bg-sky-100 text-sky-700 w-fit mb-5">
                <Microscope size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">AI-Powered Identification</h3>
              <p className="text-muted-foreground">
                Our advanced image recognition algorithms can identify thousands of pest species with 
                remarkable accuracy from a simple photograph.
              </p>
            </div>
            
            <div className="glass-card rounded-2xl p-6">
              <div className="p-3 rounded-xl bg-leaf-100 text-leaf-700 w-fit mb-5">
                <BarChart size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Data-Driven Recommendations</h3>
              <p className="text-muted-foreground">
                We analyze vast amounts of data on pesticide effectiveness, environmental impact, and 
                farmer experiences to provide tailored recommendations.
              </p>
            </div>
            
            <div className="glass-card rounded-2xl p-6">
              <div className="p-3 rounded-xl bg-purple-100 text-purple-700 w-fit mb-5">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Community Intelligence</h3>
              <p className="text-muted-foreground">
                Our platform harnesses the collective wisdom of farmers worldwide, creating a 
                continuously improving knowledge base of pest management strategies.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Global Impact Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative aspect-video overflow-hidden rounded-2xl shadow-glass-card">
                <div className="absolute inset-0 bg-gradient-to-br from-sky-500 to-sky-600 opacity-90"></div>
                <div className="absolute inset-0 p-12 flex flex-col justify-center items-center text-white text-center">
                  <Globe size={48} className="mb-6 opacity-80" />
                  <h3 className="text-2xl font-bold mb-4">Global Reach</h3>
                  <p className="text-lg opacity-90">
                    Supporting farmers across the globe with sustainable pest management solutions.
                  </p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold mb-6">Our Global Impact</h2>
              <p className="text-lg text-muted-foreground mb-6">
                PestIQ is making a difference in agricultural communities worldwide. By providing accessible, 
                accurate pest identification and targeted treatment recommendations, we're helping farmers:
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-lg text-muted-foreground">Reduce chemical pesticide usage by up to 40%</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-lg text-muted-foreground">Increase crop yields through more effective pest control</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-lg text-muted-foreground">Adopt more environmentally sustainable farming practices</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-lg text-muted-foreground">Share knowledge and experiences across geographical boundaries</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 bg-leaf-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Join Our Community</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Be part of the agricultural revolution. Join thousands of farmers who are already using 
            PestIQ to transform their pest management strategies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/upload" className="btn-primary px-8 py-3">
              Try Pest Identification
            </Link>
            <Link to="/feedback" className="btn-outline px-8 py-3">
              Share Your Experience
            </Link>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default About;
