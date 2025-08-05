import React from 'react';
import { NextSeo } from 'next-seo';
import Navigation from '@/components/layout/Navigation';
import HeroSection from '@/components/home/HeroSection';
import FeaturesSection from '@/components/home/FeaturesSection';
import PreviewSection from '@/components/home/PreviewSection';

const HomePage: React.FC = () => {
  return (
    <>
      <NextSeo
        title="SugoNime | Personalized Anime News & Recommendations"
        description="SugoNime delivers real-time anime news, weekly recommendations, and personalized updates based on your favorite genres. Stay updated with the latest anime trends."
        canonical="https://sugonime.com"
        openGraph={{
          url: 'https://sugonime.com',
          title: 'SugoNime - Personalized Anime News & Recommendations',
          description: 'Your anime journey starts here. Curated news, recommendations, and community insights.',
          images: [
            {
              url: 'https://sugonime.com/og-image.jpg',
              width: 1200,
              height: 630,
              alt: 'SugoNime - Anime Recommendations Platform',
            },
          ],
          site_name: 'SugoNime',
        }}
        twitter={{
          handle: '@sugonime',
          site: '@sugonime',
          cardType: 'summary_large_image',
        }}
        additionalMetaTags={[
          {
            name: 'keywords',
            content: 'SugoNime, anime news, anime recommendations, watch anime online, anime community, latest anime, anime reviews, anime updates, personalized anime feed, anime newsletter, anime genres',
          },
          {
            name: 'author',
            content: 'SugoNime Team',
          },
          {
            name: 'robots',
            content: 'index, follow',
          },
          {
            name: 'theme-color',
            content: '#00ffff',
          },
        ]}
        additionalLinkTags={[
          {
            rel: 'icon',
            href: '/favicon.ico',
          },
          {
            rel: 'apple-touch-icon',
            href: '/apple-touch-icon.png',
            sizes: '180x180',
          },
          {
            rel: 'manifest',
            href: '/manifest.json',
          },
        ]}
      />

      <div className="min-h-screen bg-dark-900">
        <Navigation />
        
        <main>
          <HeroSection />
          <FeaturesSection />
          <PreviewSection />
        </main>

        <footer className="bg-dark-800 border-t border-dark-700 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Brand */}
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-r from-neon-pink to-neon-cyan rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">S</span>
                  </div>
                  <span className="text-xl font-bold gradient-text">
                    SugoNime
                  </span>
                </div>
                <p className="text-dark-300 mb-4 max-w-md">
                  Your ultimate destination for personalized anime recommendations, 
                  latest news, and community-driven reviews. Join the digital anime revolution.
                </p>
                <div className="flex space-x-4">
                  <a href="#" className="text-dark-400 hover:text-neon-cyan transition-colors">
                    Twitter
                  </a>
                  <a href="#" className="text-dark-400 hover:text-neon-cyan transition-colors">
                    Discord
                  </a>
                  <a href="#" className="text-dark-400 hover:text-neon-cyan transition-colors">
                    Reddit
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                <ul className="space-y-2">
                  <li><a href="/feed" className="text-dark-400 hover:text-neon-cyan transition-colors">Feed</a></li>
                  <li><a href="/recommendations" className="text-dark-400 hover:text-neon-cyan transition-colors">Recommendations</a></li>
                  <li><a href="/news" className="text-dark-400 hover:text-neon-cyan transition-colors">News</a></li>
                  <li><a href="/community" className="text-dark-400 hover:text-neon-cyan transition-colors">Community</a></li>
                </ul>
              </div>

              {/* Support */}
              <div>
                <h3 className="text-white font-semibold mb-4">Support</h3>
                <ul className="space-y-2">
                  <li><a href="/help" className="text-dark-400 hover:text-neon-cyan transition-colors">Help Center</a></li>
                  <li><a href="/contact" className="text-dark-400 hover:text-neon-cyan transition-colors">Contact Us</a></li>
                  <li><a href="/privacy" className="text-dark-400 hover:text-neon-cyan transition-colors">Privacy Policy</a></li>
                  <li><a href="/terms" className="text-dark-400 hover:text-neon-cyan transition-colors">Terms of Service</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-dark-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
              <p className="text-dark-400 text-sm">
                © 2024 SugoNime. All rights reserved.
              </p>
              <p className="text-dark-400 text-sm mt-2 md:mt-0">
                Made with ❤️ for the anime community
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default HomePage;

