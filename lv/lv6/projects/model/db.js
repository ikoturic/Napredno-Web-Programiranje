var mongoose = require('mongoose');
require('dotenv').config();

var mongoUri = process.env.MONGODB_URI || 'mongodb://localhost/projects';

mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

mongoose.connection.on('connected', function() {
  console.log('✓ MongoDB povezan uspješno!');
});

mongoose.connection.on('error', function(err) {
  console.log('✗ MongoDB greška:', err);
});

// Load models
require('./users');
require('./projects');
