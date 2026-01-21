var mongoose = require('mongoose');

var projectSchema = new mongoose.Schema({  
  naziv: String,
  opis: String,
  cijena: Number,
  obavljeniPoslovi: String,
  datumPocetka: { type: Date, default: Date.now },
  datumZavrsetka: Date,
  voditelj: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: true 
  },
  clanoviTima: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  arhiviran: { 
    type: Boolean, 
    default: false 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

mongoose.model('Project', projectSchema);
