import React from 'react';

const Programs = () => {
  const programs = [
    {
      title: 'Elite Football Academy',
      description: 'Comprehensive football training with professional coaches, tactical analysis, and competitive match experience.',
      duration: '12 Months',
      level: 'Professional',
      icon: '⚽',
    },
    {
      title: 'Basketball Excellence',
      description: 'Intensive basketball program focusing on skills development, team dynamics, and strategic gameplay.',
      duration: '8 Months',
      level: 'Advanced',
      icon: '🏀',
    },
    {
      title: 'Tennis Mastery',
      description: 'Personalized tennis coaching with former ATP professionals, covering technique, strategy, and mental toughness.',
      duration: '6 Months',
      level: 'Intermediate - Advanced',
      icon: '🎾',
    },
    {
      title: 'Swimming Champions',
      description: 'Olympic-level swimming program with certified coaches, advanced training techniques, and competition preparation.',
      duration: '10 Months',
      level: 'All Levels',
      icon: '🏊',
    },
    {
      title: 'Athletic Performance',
      description: 'Multi-sport conditioning program designed to enhance speed, strength, endurance, and overall athletic ability.',
      duration: '6 Months',
      level: 'All Levels',
      icon: '🏃',
    },
    {
      title: 'Youth Development',
      description: 'Age-appropriate training programs for young athletes focusing on fundamentals, fun, and long-term development.',
      duration: 'Ongoing',
      level: 'Beginner',
      icon: '🏆',
    },
  ];

  return (
    <section id="programs" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Elite Programs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our comprehensive range of sports programs, each designed to deliver exceptional results and transform athletes into champions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl mb-4">{program.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{program.title}</h3>
              <p className="text-gray-600 mb-4">{program.description}</p>
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>Duration: {program.duration}</span>
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full">{program.level}</span>
              </div>
              <button className="mt-4 w-full btn-primary">Learn More</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;