import React from 'react';
import { motion } from 'framer-motion';
import { 
  Brain, 
  Newspaper, 
  Mail, 
  Users, 
  Zap, 
  Heart,
  TrendingUp,
  Shield,
  Smartphone
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Recommendations',
      description: 'Our advanced algorithm learns from your preferences to suggest anime you\'ll love.',
      color: 'neon-purple',
      delay: 0.1,
    },
    {
      icon: Newspaper,
      title: 'Real-time Anime News',
      description: 'Stay updated with the latest anime releases, industry news, and trending topics.',
      color: 'neon-cyan',
      delay: 0.2,
    },
    {
      icon: Mail,
      title: 'Personalized Newsletters',
      description: 'Receive weekly curated recommendations and news directly in your inbox.',
      color: 'neon-pink',
      delay: 0.3,
    },
    {
      icon: Users,
      title: 'Vibrant Community',
      description: 'Connect with fellow anime enthusiasts, share reviews, and discover hidden gems.',
      color: 'neon-green',
      delay: 0.4,
    },
    {
      icon: TrendingUp,
      title: 'Trending Analytics',
      description: 'Discover what\'s popular in the anime world with real-time trending data.',
      color: 'neon-orange',
      delay: 0.5,
    },
    {
      icon: Smartphone,
      title: 'Mobile Optimized',
      description: 'Enjoy a seamless experience across all devices with our responsive design.',
      color: 'neon-blue',
      delay: 0.6,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-neon-purple/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-neon-cyan/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center space-x-2 bg-dark-800/50 backdrop-blur-sm border border-neon-cyan/30 rounded-full px-4 py-2 mb-6">
            <Zap className="w-4 h-4 text-neon-cyan" />
            <span className="text-sm font-medium text-neon-cyan">
              Powerful Features
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Everything You Need for Your
            <span className="block gradient-text">Anime Adventure</span>
          </h2>
          
          <p className="text-xl text-dark-200 max-w-3xl mx-auto">
            SugoNime combines cutting-edge technology with anime passion to deliver 
            an unparalleled experience for every otaku.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                style={{ animationDelay: `${feature.delay}s` }}
              >
                <Card 
                  variant="glass" 
                  className="h-full group hover:border-neon-cyan/50 transition-all duration-300"
                  hover={true}
                >
                  <CardContent className="p-6">
                    {/* Icon */}
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-${feature.color}/20 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-6 h-6 text-${feature.color}`} />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-neon-cyan transition-colors duration-300">
                      {feature.title}
                    </h3>

                    {/* Description */}
                    <p className="text-dark-300 leading-relaxed">
                      {feature.description}
                    </p>

                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-neon-pink/5 via-neon-cyan/5 to-neon-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center space-x-4 bg-dark-800/50 backdrop-blur-sm border border-dark-600 rounded-2xl p-6">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-neon-green" />
              <span className="text-sm font-medium text-neon-green">
                100% Free to Start
              </span>
            </div>
            <div className="w-px h-6 bg-dark-600" />
            <div className="flex items-center space-x-2">
              <Heart className="w-5 h-5 text-neon-pink" />
              <span className="text-sm font-medium text-neon-pink">
                Made by Anime Fans
              </span>
            </div>
            <div className="w-px h-6 bg-dark-600" />
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-neon-cyan" />
              <span className="text-sm font-medium text-neon-cyan">
                Lightning Fast
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;

