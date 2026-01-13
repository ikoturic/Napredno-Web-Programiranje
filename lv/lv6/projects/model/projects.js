var mongoose = require('mongoose');

var projectSchema = new mongoose.Schema({  
  naziv: String,
  opis: String,
  cijena: Number,
  obavljeniPoslovi: String,
  datumPocetka: { type: Date, default: Date.now },
  datumZavrsetka: Date,
  clanoviTima: [{
    ime: String,
    prezime: String,
    uloga: String,
    email: String
  }]
});

mongoose.model('Project', projectSchema);
