import React from 'react';
import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en" className="dark">
      <Head>
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.myanimelist.net" />
        
        {/* Favicon and app icons */}
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        
        {/* Theme and browser configuration */}
        <meta name="theme-color" content="#00ffff" />
        <meta name="msapplication-TileColor" content="#00ffff" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        
        {/* Structured Data for Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'SugoNime',
              url: 'https://sugonime.com',
              logo: 'https://sugonime.com/logo.png',
              description: 'Personalized anime recommendations and news platform',
              sameAs: [
                'https://twitter.com/sugonime',
                'https://discord.gg/sugonime',
                'https://reddit.com/r/sugonime',
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'customer service',
                email: 'support@sugonime.com',
              },
            }),
          }}
        />
        
        {/* Structured Data for Website */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'SugoNime',
              url: 'https://sugonime.com',
              description: 'SugoNime delivers real-time anime news, weekly recommendations, and personalized updates based on your favorite genres.',
              potentialAction: {
                '@type': 'SearchAction',
                target: 'https://sugonime.com/search?q={search_term_string}',
                'query-input': 'required name=search_term_string',
              },
            }),
          }}
        />
      </Head>
      <body className="bg-dark-900 text-white antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

