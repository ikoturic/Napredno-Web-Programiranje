var express = require('express');
var router = express.Router();
var mongoose = require('mongoose');

// GET registracija stranica
router.get('/register', function(req, res) {
  if (req.session && req.session.userId) {
    return res.redirect('/projects');
  }
  res.render('auth/register', { 
    title: 'Registracija',
    error: null 
  });
});

// POST registracija
router.post('/register', function(req, res) {
  var User = mongoose.model('User');
  
  var username = req.body.username;
  var email = req.body.email;
  var password = req.body.password;
  var ime = req.body.ime;
  var prezime = req.body.prezime;
  
  // Provjera jesu li sva polja popunjena
  if (!username || !email || !password || !ime || !prezime) {
    return res.render('auth/register', {
      title: 'Registracija',
      error: 'Sva polja su obavezna'
    });
  }
  
  // Provjera postoji li već korisnik sa istim username ili email
  User.findOne({ $or: [{ username: username }, { email: email }] }, function(err, existingUser) {
    if (err) {
      return res.render('auth/register', {
        title: 'Registracija',
        error: 'Greška prilikom provjere korisnika'
      });
    }
    
    if (existingUser) {
      return res.render('auth/register', {
        title: 'Registracija',
        error: 'Korisnik sa tim korisničkim imenom ili emailom već postoji'
      });
    }
    
    // Kreiraj novog korisnika
    User.create({
      username: username,
      email: email,
      password: password,
      ime: ime,
      prezime: prezime
    }, function(err, user) {
      if (err) {
        return res.render('auth/register', {
          title: 'Registracija',
          error: 'Greška prilikom kreiranja korisnika'
        });
      }
      
      // Automatski prijavi korisnika nakon registracije
      req.session.userId = user._id;
      res.redirect('/projects');
    });
  });
});

// GET login stranica
router.get('/login', function(req, res) {
  if (req.session && req.session.userId) {
    return res.redirect('/projects');
  }
  res.render('auth/login', { 
    title: 'Prijava',
    error: null 
  });
});

// POST login
router.post('/login', function(req, res) {
  var User = mongoose.model('User');
  
  var username = req.body.username;
  var password = req.body.password;
  
  User.findOne({ username: username }, function(err, user) {
    if (err || !user) {
      return res.render('auth/login', {
        title: 'Prijava',
        error: 'Pogrešno korisničko ime ili lozinka'
      });
    }
    
    user.comparePassword(password, function(err, isMatch) {
      if (err || !isMatch) {
        return res.render('auth/login', {
          title: 'Prijava',
          error: 'Pogrešno korisničko ime ili lozinka'
        });
      }
      
      // Spremi userId u session
      req.session.userId = user._id;
      res.redirect('/projects');
    });
  });
});

// GET logout
router.get('/logout', function(req, res) {
  if (req.session) {
    req.session.destroy(function(err) {
      if (err) {
        return res.redirect('/projects');
      }
      res.redirect('/auth/login');
    });
  } else {
    res.redirect('/auth/login');
  }
});

module.exports = router;
