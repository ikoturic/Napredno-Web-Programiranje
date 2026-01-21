var mongoose = require('mongoose');
var bcrypt = require('bcrypt');

var userSchema = new mongoose.Schema({  
  username: { 
    type: String, 
    required: true, 
    unique: true,
    trim: true
  },
  email: { 
    type: String, 
    required: true, 
    unique: true,
    lowercase: true,
    trim: true
  },
  password: { 
    type: String, 
    required: true 
  },
  ime: { 
    type: String, 
    required: true 
  },
  prezime: { 
    type: String, 
    required: true 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

// Hash password prije spremanja u bazu
userSchema.pre('save', function(next) {
  var user = this;
  
  // Hash samo ako je password modificiran
  if (!user.isModified('password')) return next();
  
  // Generiraj salt i hashiraj password
  bcrypt.hash(user.password, 10, function(err, hash) {
    if (err) return next(err);
    
    user.password = hash;
    next();
  });
});

// Metoda za provjeru passworda
userSchema.methods.comparePassword = function(candidatePassword, callback) {
  bcrypt.compare(candidatePassword, this.password, function(err, isMatch) {
    if (err) return callback(err);
    callback(null, isMatch);
  });
};

mongoose.model('User', userSchema);
