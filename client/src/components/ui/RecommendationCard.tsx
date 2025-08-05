import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Bookmark, Star, Play, Eye, Calendar } from 'lucide-react';
import Image from 'next/image';
import { cn, formatScore, getGenreColor, getStatusColor } from '@/lib/utils';
import { Card } from './Card';
import Button from './Button';

interface AnimeData {
  id: string;
  title: string;
  englishTitle?: string;
  image: string;
  bannerImage?: string;
  score: number;
  status: string;
  genres: string[];
  year: number;
  episodes: number;
  duration: string;
  synopsis: string;
  studio: string;
  isLiked?: boolean;
  isSaved?: boolean;
  isWatched?: boolean;
}

interface RecommendationCardProps {
  anime: AnimeData;
  variant?: 'default' | 'compact' | 'featured' | 'list';
  showActions?: boolean;
  onLike?: (id: string) => void;
  onSave?: (id: string) => void;
  onWatch?: (id: string) => void;
  onClick?: (anime: AnimeData) => void;
  className?: string;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({
  anime,
  variant = 'default',
  showActions = true,
  onLike,
  onSave,
  onWatch,
  onClick,
  className,
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleAction = (action: () => void, event: React.MouseEvent) => {
    event.stopPropagation();
    action();
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    hover: { y: -5, scale: 1.02 },
  };

  if (variant === 'compact') {
    return (
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        whileHover="hover"
        className={cn(
          'group cursor-pointer',
          className
        )}
        onClick={() => onClick?.(anime)}
      >
        <Card variant="anime" padding="none" className="h-full">
          <div className="relative aspect-anime">
            <Image
              src={anime.image}
              alt={anime.title}
              fill
              className={cn(
                'object-cover transition-all duration-300',
                'group-hover:scale-110',
                !imageLoaded && 'bg-dark-700 animate-pulse'
              )}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Score Badge */}
            <div className="absolute top-2 right-2 bg-dark-900/80 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
              <Star className="w-3 h-3 text-yellow-400 fill-current" />
              <span className="text-xs font-semibold text-white">
                {formatScore(anime.score)}
              </span>
            </div>

            {/* Quick Actions */}
            {showActions && (
              <div className="absolute bottom-2 right-2 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Button
                  size="sm"
                  variant="ghost"
                  className="w-8 h-8 p-0 bg-dark-900/80 backdrop-blur-sm"
                  onClick={(e) => handleAction(() => onLike?.(anime.id), e)}
                >
                  <Heart className={cn(
                    'w-4 h-4',
                    anime.isLiked ? 'text-red-500 fill-current' : 'text-white'
                  )} />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="w-8 h-8 p-0 bg-dark-900/80 backdrop-blur-sm"
                  onClick={(e) => handleAction(() => onSave?.(anime.id), e)}
                >
                  <Bookmark className={cn(
                    'w-4 h-4',
                    anime.isSaved ? 'text-neon-cyan fill-current' : 'text-white'
                  )} />
                </Button>
              </div>
            )}
          </div>
          
          <div className="p-3">
            <h3 className="font-semibold text-white text-sm line-clamp-2 mb-1">
              {anime.title}
            </h3>
            <div className="flex items-center justify-between text-xs text-dark-300">
              <span>{anime.year}</span>
              <span className={getStatusColor(anime.status)}>
                {anime.status}
              </span>
            </div>
          </div>
        </Card>
      </motion.div>
    );
  }

  if (variant === 'featured') {
    return (
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        whileHover="hover"
        className={cn(
          'group cursor-pointer',
          className
        )}
        onClick={() => onClick?.(anime)}
      >
        <Card variant="anime" padding="none" className="h-full overflow-hidden">
          <div className="relative h-64">
            <Image
              src={anime.bannerImage || anime.image}
              alt={anime.title}
              fill
              className={cn(
                'object-cover transition-all duration-500',
                'group-hover:scale-105',
                !imageLoaded && 'bg-dark-700 animate-pulse'
              )}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
            
            {/* Content Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-white mb-2 line-clamp-2">
                    {anime.title}
                  </h2>
                  {anime.englishTitle && (
                    <p className="text-dark-300 text-sm mb-2">
                      {anime.englishTitle}
                    </p>
                  )}
                  <div className="flex items-center space-x-4 text-sm text-dark-300 mb-3">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span>{formatScore(anime.score)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{anime.year}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Play className="w-4 h-4" />
                      <span>{anime.episodes} eps</span>
                    </div>
                    <span className={getStatusColor(anime.status)}>
                      {anime.status}
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Genres */}
              <div className="flex flex-wrap gap-2 mb-4">
                {anime.genres.slice(0, 4).map((genre) => (
                  <span
                    key={genre}
                    className={cn(
                      'px-2 py-1 rounded-full text-xs font-medium text-white',
                      getGenreColor(genre)
                    )}
                  >
                    {genre}
                  </span>
                ))}
              </div>

              {/* Actions */}
              {showActions && (
                <div className="flex items-center space-x-3">
                  <Button
                    variant="primary"
                    size="sm"
                    leftIcon={<Play className="w-4 h-4" />}
                    onClick={(e) => handleAction(() => onWatch?.(anime.id), e)}
                  >
                    Watch Now
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => handleAction(() => onLike?.(anime.id), e)}
                  >
                    <Heart className={cn(
                      'w-4 h-4',
                      anime.isLiked ? 'text-red-500 fill-current' : 'text-white'
                    )} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => handleAction(() => onSave?.(anime.id), e)}
                  >
                    <Bookmark className={cn(
                      'w-4 h-4',
                      anime.isSaved ? 'text-neon-cyan fill-current' : 'text-white'
                    )} />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </Card>
      </motion.div>
    );
  }

  // Default variant
  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      className={cn(
        'group cursor-pointer',
        className
      )}
      onClick={() => onClick?.(anime)}
    >
      <Card variant="anime" padding="none" className="h-full">
        <div className="relative aspect-anime">
          <Image
            src={anime.image}
            alt={anime.title}
            fill
            className={cn(
              'object-cover transition-all duration-300',
              'group-hover:scale-110',
              !imageLoaded && 'bg-dark-700 animate-pulse'
            )}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Score Badge */}
          <div className="absolute top-3 right-3 bg-dark-900/80 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm font-semibold text-white">
              {formatScore(anime.score)}
            </span>
          </div>

          {/* Status Badge */}
          <div className="absolute top-3 left-3">
            <span className={cn(
              'px-2 py-1 rounded-full text-xs font-medium bg-dark-900/80 backdrop-blur-sm',
              getStatusColor(anime.status)
            )}>
              {anime.status}
            </span>
          </div>

          {/* Quick Actions */}
          {showActions && (
            <div className="absolute bottom-3 right-3 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Button
                size="sm"
                variant="ghost"
                className="w-10 h-10 p-0 bg-dark-900/80 backdrop-blur-sm"
                onClick={(e) => handleAction(() => onLike?.(anime.id), e)}
              >
                <Heart className={cn(
                  'w-5 h-5',
                  anime.isLiked ? 'text-red-500 fill-current' : 'text-white'
                )} />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="w-10 h-10 p-0 bg-dark-900/80 backdrop-blur-sm"
                onClick={(e) => handleAction(() => onSave?.(anime.id), e)}
              >
                <Bookmark className={cn(
                  'w-5 h-5',
                  anime.isSaved ? 'text-neon-cyan fill-current' : 'text-white'
                )} />
              </Button>
            </div>
          )}
        </div>
        
        <div className="p-4">
          <h3 className="font-semibold text-white text-lg mb-2 line-clamp-2">
            {anime.title}
          </h3>
          
          {anime.englishTitle && (
            <p className="text-dark-300 text-sm mb-3 line-clamp-1">
              {anime.englishTitle}
            </p>
          )}

          <div className="flex items-center justify-between text-sm text-dark-300 mb-3">
            <span>{anime.year}</span>
            <span>{anime.episodes} episodes</span>
            <span>{anime.duration}</span>
          </div>

          {/* Genres */}
          <div className="flex flex-wrap gap-1 mb-3">
            {anime.genres.slice(0, 3).map((genre) => (
              <span
                key={genre}
                className={cn(
                  'px-2 py-1 rounded-full text-xs font-medium text-white',
                  getGenreColor(genre)
                )}
              >
                {genre}
              </span>
            ))}
          </div>

          <p className="text-dark-300 text-sm line-clamp-3 mb-4">
            {anime.synopsis}
          </p>

          {/* Studio */}
          <div className="flex items-center justify-between text-xs text-dark-400">
            <span>Studio: {anime.studio}</span>
            {anime.isWatched && (
              <div className="flex items-center space-x-1 text-neon-green">
                <Eye className="w-3 h-3" />
                <span>Watched</span>
              </div>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default RecommendationCard;

