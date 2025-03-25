
import { Camera, Leaf, Star, Shield, BarChart3, Users } from 'lucide-react';

const Features = () => {
  const features = [
    {
      name: 'AI-Powered Identification',
      description:
        'Our advanced AI algorithms accurately identify insect pests from your uploaded photographs with precision.',
      icon: Camera,
      color: 'bg-sky-100 text-sky-700',
    },
    {
      name: 'Smart Recommendations',
      description:
        'Receive targeted pesticide recommendations based on the specific pest species identified in your crops.',
      icon: Leaf,
      color: 'bg-leaf-100 text-leaf-700',
    },
    {
      name: 'Farmer Reviews',
      description:
        'Access and contribute to a growing database of farmer experiences and reviews of different pest control solutions.',
      icon: Star,
      color: 'bg-amber-100 text-amber-700',
    },
    {
      name: 'Eco-Friendly Options',
      description:
        'Discover environmentally sustainable pest management solutions that minimize ecological impact.',
      icon: Shield,
      color: 'bg-emerald-100 text-emerald-700',
    },
    {
      name: 'Data Analytics',
      description:
        'Track pest patterns and treatment effectiveness over time with comprehensive data analytics.',
      icon: BarChart3,
      color: 'bg-indigo-100 text-indigo-700',
    },
    {
      name: 'Community Knowledge',
      description:
        'Tap into collective agricultural wisdom from farmers worldwide to enhance your pest management strategy.',
      icon: Users,
      color: 'bg-purple-100 text-purple-700',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="section-heading">Advanced Features</h2>
          <p className="section-subheading">
            Our innovative platform combines cutting-edge technology with practical farming insights
            to revolutionize pest management strategies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.name}
              className="feature-card"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`p-3 rounded-xl ${feature.color} w-fit mb-5`}>
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.name}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
