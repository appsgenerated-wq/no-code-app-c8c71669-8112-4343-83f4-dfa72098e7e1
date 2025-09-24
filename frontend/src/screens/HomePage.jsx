import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import Footer from '../components/Footer';
import Button from '../components/Button';
import { BuildingStorefrontIcon, UsersIcon, GlobeAltIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

const HomePage = () => {

  const features = [
    {
      icon: <BuildingStorefrontIcon className="h-10 w-10 text-blue-600" />,
      title: 'Classic Gameplay',
      description: 'Experience the timeless fun of Monopoly with all the classic rules, properties, and cards you know and love.'
    },
    {
      icon: <UsersIcon className="h-10 w-10 text-blue-600" />,
      title: 'Online Multiplayer',
      description: 'Challenge your friends or play against others from around the world. Create public or private game rooms.'
    },
    {
      icon: <GlobeAltIcon className="h-10 w-10 text-blue-600" />,
      title: 'Play Anywhere',
      description: 'Our responsive design lets you build your empire from your desktop, tablet, or mobile phone.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero 
          title="The Classic Property Trading Game, Reimagined"
          subtitle="Buy, sell, dream, and scheme your way to riches. Play the classic Monopoly game online with friends and family."
          primaryAction={{ text: 'Play Now for Free', href: '/register' }}
          secondaryAction={{ text: 'Learn More', href: '#features' }}
        />
        
        <section id="features" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Build Your Empire</h2>
              <p className="mt-4 text-xl text-gray-600">Everything you need to become a real estate mogul.</p>
            </div>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <FeatureCard
                  key={index}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-blue-600">
          <div className="max-w-4xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              <span className="block">Ready to roll the dice?</span>
            </h2>
            <p className="mt-4 text-lg leading-6 text-blue-100">
              Create an account and start a new game in minutes.
            </p>
            <Link to="/register">
              <Button variant="secondary" size="lg" className="mt-8">Get Started</Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
