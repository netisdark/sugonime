const mongoose = require('mongoose');

const animeSchema = new mongoose.Schema({
  // Basic Information
  title: {
    type: String,
    required: [true, 'Anime title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters'],
  },
  
  englishTitle: {
    type: String,
    trim: true,
    maxlength: [200, 'English title cannot exceed 200 characters'],
  },
  
  japaneseTitle: {
    type: String,
    trim: true,
    maxlength: [200, 'Japanese title cannot exceed 200 characters'],
  },
  
  synonyms: [String],
  
  // External IDs
  malId: {
    type: Number,
    unique: true,
    sparse: true,
  },
  
  anilistId: {
    type: Number,
    unique: true,
    sparse: true,
  },
  
  kitsuId: {
    type: Number,
    unique: true,
    sparse: true,
  },
  
  // Media Information
  type: {
    type: String,
    enum: ['TV', 'Movie', 'OVA', 'ONA', 'Special', 'Music'],
    required: true,
  },
  
  status: {
    type: String,
    enum: ['Airing', 'Completed', 'Upcoming', 'Cancelled', 'Hiatus'],
    required: true,
  },
  
  episodes: {
    type: Number,
    min: [0, 'Episodes cannot be negative'],
    default: 0,
  },
  
  duration: {
    type: String, // e.g., "24 min", "1 hr 30 min"
    default: 'Unknown',
  },
  
  // Dates
  startDate: {
    year: Number,
    month: Number,
    day: Number,
  },
  
  endDate: {
    year: Number,
    month: Number,
    day: Number,
  },
  
  season: {
    type: String,
    enum: ['Winter', 'Spring', 'Summer', 'Fall'],
  },
  
  year: {
    type: Number,
    min: [1900, 'Year must be after 1900'],
    max: [new Date().getFullYear() + 5, 'Year cannot be too far in the future'],
  },
  
  // Content Information
  synopsis: {
    type: String,
    maxlength: [2000, 'Synopsis cannot exceed 2000 characters'],
    default: '',
  },
  
  background: {
    type: String,
    maxlength: [1000, 'Background cannot exceed 1000 characters'],
    default: '',
  },
  
  genres: [{
    type: String,
    enum: [
      'Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror',
      'Mystery', 'Romance', 'Sci-Fi', 'Slice of Life', 'Sports',
      'Supernatural', 'Thriller', 'Historical', 'Mecha', 'Music',
      'Psychological', 'School', 'Military', 'Shounen', 'Shoujo',
      'Seinen', 'Josei', 'Ecchi', 'Harem', 'Yaoi', 'Yuri'
    ],
  }],
  
  themes: [String], // e.g., ['School', 'Friendship', 'Coming of Age']
  
  demographics: [{
    type: String,
    enum: ['Shounen', 'Shoujo', 'Seinen', 'Josei', 'Kids'],
  }],
  
  // Ratings and Scores
  score: {
    type: Number,
    min: [0, 'Score cannot be negative'],
    max: [10, 'Score cannot exceed 10'],
    default: 0,
  },
  
  scoredBy: {
    type: Number,
    min: [0, 'Scored by cannot be negative'],
    default: 0,
  },
  
  rank: {
    type: Number,
    min: [1, 'Rank must be at least 1'],
  },
  
  popularity: {
    type: Number,
    min: [1, 'Popularity must be at least 1'],
  },
  
  members: {
    type: Number,
    min: [0, 'Members cannot be negative'],
    default: 0,
  },
  
  favorites: {
    type: Number,
    min: [0, 'Favorites cannot be negative'],
    default: 0,
  },
  
  // Images
  images: {
    jpg: {
      imageUrl: String,
      smallImageUrl: String,
      largeImageUrl: String,
    },
    webp: {
      imageUrl: String,
      smallImageUrl: String,
      largeImageUrl: String,
    },
  },
  
  bannerImage: String,
  
  // Production Information
  studios: [{
    malId: Number,
    name: String,
    url: String,
  }],
  
  producers: [{
    malId: Number,
    name: String,
    url: String,
  }],
  
  licensors: [{
    malId: Number,
    name: String,
    url: String,
  }],
  
  source: {
    type: String,
    enum: [
      'Original', 'Manga', 'Light novel', 'Visual novel', 'Video game',
      'Novel', 'Web manga', 'Digital manga', 'Book', 'Picture book',
      'Radio', 'Music', 'Other'
    ],
  },
  
  // Content Rating
  rating: {
    type: String,
    enum: ['G', 'PG', 'PG-13', 'R', 'R+', 'Rx'],
  },
  
  // Streaming and External Links
  streamingLinks: [{
    name: String,
    url: String,
  }],
  
  externalLinks: [{
    name: String,
    url: String,
  }],
  
  // Relations
  relations: [{
    relation: {
      type: String,
      enum: [
        'Sequel', 'Prequel', 'Alternative setting', 'Alternative version',
        'Side story', 'Parent story', 'Summary', 'Full story', 'Spin-off',
        'Adaptation', 'Character', 'Other'
      ],
    },
    entry: {
      malId: Number,
      type: String,
      name: String,
      url: String,
    },
  }],
  
  // SugoNime Specific Data
  popularityScore: {
    type: Number,
    min: [0, 'Popularity score cannot be negative'],
    max: [100, 'Popularity score cannot exceed 100'],
    default: 0,
  },
  
  trendingScore: {
    type: Number,
    min: [0, 'Trending score cannot be negative'],
    max: [100, 'Trending score cannot exceed 100'],
    default: 0,
  },
  
  recommendationCount: {
    type: Number,
    min: [0, 'Recommendation count cannot be negative'],
    default: 0,
  },
  
  viewCount: {
    type: Number,
    min: [0, 'View count cannot be negative'],
    default: 0,
  },
  
  // User Interactions
  userStats: {
    watching: {
      type: Number,
      default: 0,
    },
    completed: {
      type: Number,
      default: 0,
    },
    onHold: {
      type: Number,
      default: 0,
    },
    dropped: {
      type: Number,
      default: 0,
    },
    planToWatch: {
      type: Number,
      default: 0,
    },
  },
  
  // Data Management
  lastUpdated: {
    type: Date,
    default: Date.now,
  },
  
  dataSource: {
    type: String,
    enum: ['MAL', 'AniList', 'Kitsu', 'Manual'],
    default: 'Manual',
  },
  
  isActive: {
    type: Boolean,
    default: true,
  },
  
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});

// Indexes for better performance
animeSchema.index({ title: 'text', englishTitle: 'text', japaneseTitle: 'text' });
animeSchema.index({ genres: 1 });
animeSchema.index({ score: -1 });
animeSchema.index({ popularity: 1 });
animeSchema.index({ year: -1 });
animeSchema.index({ status: 1 });
animeSchema.index({ type: 1 });
animeSchema.index({ malId: 1 });
animeSchema.index({ anilistId: 1 });
animeSchema.index({ popularityScore: -1 });
animeSchema.index({ trendingScore: -1 });
animeSchema.index({ createdAt: -1 });

// Virtual for formatted score
animeSchema.virtual('formattedScore').get(function() {
  return this.score ? this.score.toFixed(1) : 'N/A';
});

// Virtual for display title
animeSchema.virtual('displayTitle').get(function() {
  return this.englishTitle || this.title;
});

// Virtual for year from start date
animeSchema.virtual('releaseYear').get(function() {
  return this.year || (this.startDate && this.startDate.year) || null;
});

// Virtual for season and year
animeSchema.virtual('seasonYear').get(function() {
  const year = this.releaseYear;
  const season = this.season;
  return season && year ? `${season} ${year}` : year || 'Unknown';
});

// Static method to find trending anime
animeSchema.statics.findTrending = function(limit = 10) {
  return this.find({ isActive: true })
    .sort({ trendingScore: -1, score: -1 })
    .limit(limit);
};

// Static method to find popular anime
animeSchema.statics.findPopular = function(limit = 10) {
  return this.find({ isActive: true })
    .sort({ popularityScore: -1, members: -1 })
    .limit(limit);
};

// Static method to find top rated anime
animeSchema.statics.findTopRated = function(limit = 10) {
  return this.find({ 
    isActive: true,
    scoredBy: { $gte: 1000 } // Only include anime with enough ratings
  })
    .sort({ score: -1, scoredBy: -1 })
    .limit(limit);
};

// Static method to find anime by genre
animeSchema.statics.findByGenre = function(genre, limit = 20) {
  return this.find({ 
    isActive: true,
    genres: genre 
  })
    .sort({ score: -1, popularity: 1 })
    .limit(limit);
};

// Static method to search anime
animeSchema.statics.searchAnime = function(query, limit = 20) {
  return this.find({
    isActive: true,
    $text: { $search: query }
  }, {
    score: { $meta: 'textScore' }
  })
    .sort({ score: { $meta: 'textScore' } })
    .limit(limit);
};

// Instance method to increment view count
animeSchema.methods.incrementViewCount = function() {
  this.viewCount += 1;
  return this.save();
};

// Instance method to update popularity score
animeSchema.methods.updatePopularityScore = function() {
  // Calculate popularity based on various factors
  const memberWeight = Math.log(this.members + 1) * 10;
  const scoreWeight = this.score * 5;
  const favoritesWeight = Math.log(this.favorites + 1) * 15;
  const viewWeight = Math.log(this.viewCount + 1) * 5;
  
  this.popularityScore = Math.min(100, memberWeight + scoreWeight + favoritesWeight + viewWeight);
  return this.save();
};

module.exports = mongoose.model('Anime', animeSchema);

