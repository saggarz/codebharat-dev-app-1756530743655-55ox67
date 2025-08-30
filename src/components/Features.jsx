import React from 'react';

const Features = () => {
  const features = [
    {
      title: 'World-Class Facilities',
      description: 'State-of-the-art training facilities with the latest equipment and technology.',
      icon: '🏟️',
    },
    {
      title: 'Expert Coaches',
      description: 'Learn from former professional athletes and certified coaches with proven track records.',
      icon: '👨‍🏫',
    },
    {
      title: 'Personalized Training',
      description: 'Customized training programs tailored to your specific goals and abilities.',
      icon: '🎯',
    },
    {
      title: 'Nutrition Planning',
      description: 'Professional nutritionists create diet plans to optimize performance and recovery.',
      icon: '🥗',
    },
    {
      title: 'Mental Coaching',
      description: 'Sports psychology experts help develop mental toughness and competitive mindset.',
      icon: '🧠',
    },
    {
      title: 'Injury Prevention',
      description: 'Comprehensive injury prevention programs and on-site medical support.',
      icon: '🩺',
    },
  ];

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose EliteSports Academy
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We provide everything you need to excel in your sport. From world-class facilities to expert guidance, every aspect of your development is covered.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;