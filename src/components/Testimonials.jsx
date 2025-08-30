import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Professional Tennis Player',
      image: '👩',
      content: 'EliteSports Academy transformed my career. The personalized training and mental coaching took my game to the next level. I qualified for my first Grand Slam within 6 months!',
      rating: 5,
    },
    {
      name: 'Marcus Williams',
      role: 'College Football Star',
      image: '👨',
      content: 'The football program here is unmatched. From the coaching staff to the facilities, everything is designed to make you better. I received scholarships from 5 top universities!',
      rating: 5,
    },
    {
      name: 'Emma Chen',
      role: 'Youth Swimming Champion',
      image: '👩',
      content: 'My daughter joined the swimming program 2 years ago and has shown incredible improvement. The coaches really care about each athlete\'s development and success.',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from athletes who have achieved their dreams through our academy. Their success is our greatest reward.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6 shadow-md">
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-4">{testimonial.image}</div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4 italic">"{testimonial.content}"</p>
              <div className="flex">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400">⭐</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;