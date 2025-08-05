import React from 'react';
import type { AppProps } from 'next/app';
import { DefaultSeo } from 'next-seo';
import { Toaster } from 'react-hot-toast';
import '@/styles/globals.css';

// Default SEO configuration
const defaultSEO = {
  title: 'SugoNime | Personalized Anime News & Recommendations',
  description: 'SugoNime delivers real-time anime news, weekly recommendations, and personalized updates based on your favorite genres.',
  canonical: 'https://sugonime.com',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://sugonime.com',
    site_name: 'SugoNime',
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
  },
  twitter: {
    handle: '@sugonime',
    site: '@sugonime',
    cardType: 'summary_large_image',
  },
  additionalMetaTags: [
    {
      name: 'viewport',
      content: 'width=device-width, initial-scale=1',
    },
    {
      name: 'theme-color',
      content: '#00ffff',
    },
    {
      name: 'msapplication-TileColor',
      content: '#00ffff',
    },
  ],
};

// Toast configuration
const toastOptions = {
  duration: 4000,
  position: 'top-right' as const,
  style: {
    background: '#1a1a1a',
    color: '#ffffff',
    border: '1px solid #3a3a3a',
    borderRadius: '8px',
  },
  success: {
    iconTheme: {
      primary: '#00ffff',
      secondary: '#1a1a1a',
    },
  },
  error: {
    iconTheme: {
      primary: '#ff0080',
      secondary: '#1a1a1a',
    },
  },
};

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <DefaultSeo {...defaultSEO} />
      
      <Component {...pageProps} />
      
      <Toaster 
        toastOptions={toastOptions}
        containerStyle={{
          top: 80, // Account for navigation height
        }}
      />
    </>
  );
}

export default MyApp;

