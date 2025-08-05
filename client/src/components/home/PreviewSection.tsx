import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Play, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import RecommendationCard from '@/components/ui/RecommendationCard';
import Button from '@/components/ui/Button';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';

const PreviewSection: React.FC = () => {
  // Sample anime data for preview
  const sampleAnime = [
    {
      id: '1',
      title: 'Attack on Titan',
      englishTitle: 'Shingeki no Kyojin',
      image: 'https://cdn.myanimelist.net/images/anime/10/47347.jpg',
      bannerImage: 'https://cdn.myanimelist.net/images/anime/1517/100633.jpg',
      score: 9.0,
      status: 'Completed',
      genres: ['Action', 'Drama', 'Fantasy'],
      year: 2013,
      episodes: 25,
      duration: '24 min',
      synopsis: 'Humanity fights for survival against giant humanoid Titans.',
      studio: 'Mappa',
      isLiked: true,
      isSaved: false,
    },
    {
      id: '2',
      title: 'Demon Slayer',
      englishTitle: 'Kimetsu no Yaiba',
      image: 'https://cdn.myanimelist.net/images/anime/1286/99889.jpg',
      score: 8.7,
      status: 'Airing',
      genres: ['Action', 'Supernatural', 'Historical'],
      year: 2019,
      episodes: 26,
      duration: '23 min',
      synopsis: 'A young boy becomes a demon slayer to save his sister.',
      studio: 'Ufotable',
      isLiked: false,
      isSaved: true,
    },
    {
      id: '3',
      title: 'Your Name',
      englishTitle: 'Kimi no Na wa',
      image: 'https://cdn.myanimelist.net/images/anime/5/87048.jpg',
      score: 8.4,
      status: 'Completed',
      genres: ['Romance', 'Drama', 'Supernatural'],
      year: 2016,
      episodes: 1,
      duration: '106 min',
      synopsis: 'Two teenagers share a profound, magical connection.',
      studio: 'CoMix Wave Films',
      isLiked: true,
      isSaved: true,
    },
  ];

  const newsItems = [
    {
      id: '1',
      title: 'New Studio Ghibli Film Announced for 2024',
      excerpt: 'Hayao Miyazaki returns with another masterpiece...',
      category: 'News',
      readTime: '3 min read',
      publishedAt: '2 hours ago',
    },
    {
      id: '2',
      title: 'Anime Awards 2024: Complete Winners List',
      excerpt: 'Discover which anime took home the top honors...',
      category: 'Awards',
      readTime: '5 min read',
      publishedAt: '1 day ago',
    },
    {
      id: '3',
      title: 'Spring 2024 Anime Season Preview',
      excerpt: 'Get ready for the most anticipated releases...',
      category: 'Preview',
      readTime: '7 min read',
      publishedAt: '3 days ago',
    },
  ];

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

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-neon-pink/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-neon-cyan/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Recommendations Preview */}
        <motion.div
          className="mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-dark-800/50 backdrop-blur-sm border border-neon-pink/30 rounded-full px-4 py-2 mb-6">
              <Star className="w-4 h-4 text-neon-pink" />
              <span className="text-sm font-medium text-neon-pink">
                Personalized for You
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Discover Your Next
              <span className="block gradient-text">Favorite Anime</span>
            </h2>
            
            <p className="text-xl text-dark-200 max-w-3xl mx-auto">
              Our AI analyzes your preferences to recommend anime that perfectly match your taste.
            </p>
          </motion.div>

          {/* Anime Cards Grid */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
          >
            {sampleAnime.map((anime, index) => (
              <motion.div
                key={anime.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <RecommendationCard
                  anime={anime}
                  variant="default"
                  showActions={true}
                  onLike={(id) => console.log('Liked:', id)}
                  onSave={(id) => console.log('Saved:', id)}
                  onWatch={(id) => console.log('Watch:', id)}
                  onClick={(anime) => console.log('Clicked:', anime.title)}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div variants={itemVariants} className="text-center">
            <Link href="/signup">
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="w-5 h-5" />}
                className="px-8 py-4"
              >
                Get Personalized Recommendations
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* News Preview */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-dark-800/50 backdrop-blur-sm border border-neon-cyan/30 rounded-full px-4 py-2 mb-6">
              <TrendingUp className="w-4 h-4 text-neon-cyan" />
              <span className="text-sm font-medium text-neon-cyan">
                Latest Updates
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Stay Updated with
              <span className="block gradient-text">Anime News</span>
            </h2>
            
            <p className="text-xl text-dark-200 max-w-3xl mx-auto">
              Never miss the latest anime releases, industry news, and trending topics.
            </p>
          </motion.div>

          {/* News Cards */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
          >
            {newsItems.map((news, index) => (
              <motion.div
                key={news.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card variant="glass" className="h-full group cursor-pointer hover:border-neon-cyan/50">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-3 py-1 bg-neon-cyan/20 text-neon-cyan text-xs font-semibold rounded-full">
                        {news.category}
                      </span>
                      <span className="text-dark-400 text-xs">
                        {news.publishedAt}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-neon-cyan transition-colors duration-300 line-clamp-2">
                      {news.title}
                    </h3>
                  </CardHeader>
                  <CardContent>
                    <p className="text-dark-300 mb-4 line-clamp-3">
                      {news.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-dark-400 text-sm">
                        {news.readTime}
                      </span>
                      <ArrowRight className="w-4 h-4 text-neon-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div variants={itemVariants} className="text-center">
            <Link href="/news">
              <Button
                variant="secondary"
                size="lg"
                rightIcon={<ArrowRight className="w-5 h-5" />}
                className="px-8 py-4"
              >
                Read All News
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Newsletter Signup */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Card variant="neon" className="text-center p-8 lg:p-12">
            <div className="max-w-2xl mx-auto">
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Never Miss an Update
              </h3>
              <p className="text-dark-200 mb-8">
                Get personalized anime recommendations and the latest news delivered to your inbox weekly.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-dark-800 border border-dark-600 rounded-lg text-white placeholder-dark-400 focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan focus:outline-none transition-colors"
                />
                <Button variant="primary" size="lg">
                  Subscribe
                </Button>
              </div>
              
              <p className="text-dark-400 text-sm mt-4">
                Join 50,000+ anime fans. Unsubscribe anytime.
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default PreviewSection;

