const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    trim: true,
    minlength: [3, 'Username must be at least 3 characters long'],
    maxlength: [30, 'Username cannot exceed 30 characters'],
    match: [/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'],
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email'],
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters long'],
    select: false, // Don't include password in queries by default
  },
  avatar: {
    type: String,
    default: null,
  },
  bio: {
    type: String,
    maxlength: [500, 'Bio cannot exceed 500 characters'],
    default: '',
  },
  
  // Anime Preferences
  selectedGenres: [{
    type: String,
    enum: [
      'Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror',
      'Mystery', 'Romance', 'Sci-Fi', 'Slice of Life', 'Sports',
      'Supernatural', 'Thriller', 'Historical', 'Mecha', 'Music',
      'Psychological', 'School', 'Military', 'Shounen', 'Shoujo',
      'Seinen', 'Josei', 'Ecchi', 'Harem', 'Yaoi', 'Yuri'
    ],
  }],
  
  likedAnime: [{
    animeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Anime',
    },
    title: String,
    addedAt: {
      type: Date,
      default: Date.now,
    },
  }],
  
  savedAnime: [{
    animeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Anime',
    },
    title: String,
    addedAt: {
      type: Date,
      default: Date.now,
    },
  }],
  
  watchedAnime: [{
    animeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Anime',
    },
    title: String,
    rating: {
      type: Number,
      min: 1,
      max: 10,
    },
    review: String,
    watchedAt: {
      type: Date,
      default: Date.now,
    },
  }],
  
  // Email Preferences
  emailSubscribed: {
    type: Boolean,
    default: false,
  },
  emailPreferences: {
    news: {
      type: Boolean,
      default: true,
    },
    recommendations: {
      type: Boolean,
      default: true,
    },
    frequency: {
      type: String,
      enum: ['daily', 'weekly', 'monthly'],
      default: 'weekly',
    },
  },
  
  // Recommendation Data
  recommendations: [{
    animeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Anime',
    },
    score: {
      type: Number,
      min: 0,
      max: 1,
    },
    reason: String,
    createdAt: {
      type: Date,
      default: Date.now,
    },
  }],
  
  lastRecommendationSent: {
    type: Date,
    default: null,
  },
  
  // User Activity
  lastLogin: {
    type: Date,
    default: Date.now,
  },
  
  loginCount: {
    type: Number,
    default: 0,
  },
  
  // Account Status
  isActive: {
    type: Boolean,
    default: true,
  },
  
  isVerified: {
    type: Boolean,
    default: false,
  },
  
  verificationToken: String,
  
  passwordResetToken: String,
  passwordResetExpires: Date,
  
  // Privacy Settings
  profileVisibility: {
    type: String,
    enum: ['public', 'friends', 'private'],
    default: 'public',
  },
  
  showEmail: {
    type: Boolean,
    default: false,
  },
  
  // Onboarding
  onboardingCompleted: {
    type: Boolean,
    default: false,
  },
  
  onboardingStep: {
    type: Number,
    default: 0,
  },
  
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});

// Indexes for better performance
userSchema.index({ email: 1 });
userSchema.index({ username: 1 });
userSchema.index({ selectedGenres: 1 });
userSchema.index({ 'likedAnime.animeId': 1 });
userSchema.index({ createdAt: -1 });

// Virtual for user's full recommendation count
userSchema.virtual('recommendationCount').get(function() {
  return this.recommendations.length;
});

// Virtual for user's anime interaction count
userSchema.virtual('animeInteractionCount').get(function() {
  return this.likedAnime.length + this.savedAnime.length + this.watchedAnime.length;
});

// Pre-save middleware to hash password
userSchema.pre('save', async function(next) {
  // Only hash the password if it has been modified (or is new)
  if (!this.isModified('password')) return next();
  
  try {
    // Hash password with cost of 12
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Instance method to check password
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Instance method to get recommendation preferences
userSchema.methods.getRecommendationPreferences = function() {
  return {
    genres: this.selectedGenres,
    likedAnime: this.likedAnime.map(anime => anime.animeId),
    watchedAnime: this.watchedAnime.map(anime => ({
      id: anime.animeId,
      rating: anime.rating,
    })),
  };
};

// Instance method to add liked anime
userSchema.methods.addLikedAnime = function(animeId, title) {
  const alreadyLiked = this.likedAnime.some(anime => 
    anime.animeId.toString() === animeId.toString()
  );
  
  if (!alreadyLiked) {
    this.likedAnime.push({ animeId, title });
  }
  
  return this.save();
};

// Instance method to remove liked anime
userSchema.methods.removeLikedAnime = function(animeId) {
  this.likedAnime = this.likedAnime.filter(anime => 
    anime.animeId.toString() !== animeId.toString()
  );
  
  return this.save();
};

// Instance method to add saved anime
userSchema.methods.addSavedAnime = function(animeId, title) {
  const alreadySaved = this.savedAnime.some(anime => 
    anime.animeId.toString() === animeId.toString()
  );
  
  if (!alreadySaved) {
    this.savedAnime.push({ animeId, title });
  }
  
  return this.save();
};

// Instance method to remove saved anime
userSchema.methods.removeSavedAnime = function(animeId) {
  this.savedAnime = this.savedAnime.filter(anime => 
    anime.animeId.toString() !== animeId.toString()
  );
  
  return this.save();
};

// Static method to find users for recommendations
userSchema.statics.findUsersForRecommendations = function() {
  return this.find({
    isActive: true,
    onboardingCompleted: true,
    selectedGenres: { $exists: true, $not: { $size: 0 } },
  });
};

module.exports = mongoose.model('User', userSchema);

