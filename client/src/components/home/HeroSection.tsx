import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles, Zap } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const HeroSection: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  const floatingElements = [
    { icon: Sparkles, delay: 0, x: '10%', y: '20%' },
    { icon: Zap, delay: 1, x: '80%', y: '30%' },
    { icon: Play, delay: 2, x: '15%', y: '70%' },
    { icon: Sparkles, delay: 3, x: '85%', y: '80%' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 cyber-grid opacity-20" />
      
      {/* Animated Background Gradients */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-pink/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-cyan/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-neon-purple/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Floating Elements */}
      {floatingElements.map((element, index) => {
        const Icon = element.icon;
        return (
          <motion.div
            key={index}
            className="absolute text-neon-cyan/30"
            style={{ left: element.x, top: element.y }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 180, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: element.delay,
              ease: 'easeInOut',
            }}
          >
            <Icon className="w-8 h-8" />
          </motion.div>
        );
      })}

      {/* Main Content */}
      <motion.div
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center space-x-2 bg-dark-800/50 backdrop-blur-sm border border-neon-cyan/30 rounded-full px-4 py-2 mb-8"
        >
          <Sparkles className="w-4 h-4 text-neon-cyan" />
          <span className="text-sm font-medium text-neon-cyan">
            Powered by AI Recommendations
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6"
        >
          <span className="block text-white mb-2">
            Your Anime Journey
          </span>
          <span className="block gradient-text neon-text">
            Starts Here
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-xl sm:text-2xl text-dark-200 mb-8 max-w-3xl mx-auto leading-relaxed"
        >
          Discover personalized anime recommendations, stay updated with the latest news, 
          and join a community of anime enthusiasts in the digital realm of{' '}
          <span className="text-neon-cyan font-semibold">SugoNime</span>
        </motion.p>

        {/* Features List */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-6 mb-12 text-dark-300"
        >
          {[
            '🎯 Personalized Recommendations',
            '📰 Real-time Anime News',
            '💌 Weekly Email Updates',
            '🌟 Community Reviews',
          ].map((feature, index) => (
            <div
              key={index}
              className="flex items-center space-x-2 bg-dark-800/30 backdrop-blur-sm rounded-lg px-4 py-2"
            >
              <span className="text-sm font-medium">{feature}</span>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link href="/signup">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="w-5 h-5" />}
              neonEffect
              className="text-lg px-8 py-4"
            >
              Start Your Journey
            </Button>
          </Link>
          
          <Link href="/demo">
            <Button
              variant="ghost"
              size="lg"
              leftIcon={<Play className="w-5 h-5" />}
              className="text-lg px-8 py-4"
            >
              Watch Demo
            </Button>
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
        >
          {[
            { number: '10K+', label: 'Anime Titles' },
            { number: '50K+', label: 'Active Users' },
            { number: '1M+', label: 'Recommendations' },
            { number: '99%', label: 'Satisfaction' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold gradient-text mb-2">
                {stat.number}
              </div>
              <div className="text-dark-400 text-sm font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-neon-cyan rounded-full flex justify-center">
          <div className="w-1 h-3 bg-neon-cyan rounded-full mt-2 animate-pulse" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;

