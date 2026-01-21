// Middleware za provjeru je li korisnik prijavljen
module.exports.isLoggedIn = function(req, res, next) {
  if (req.session && req.session.userId) {
    return next();
  }
  res.redirect('/auth/login');
};

// Middleware za provjeru je li korisnik voditelj projekta
module.exports.isProjectLeader = function(req, res, next) {
  var mongoose = require('mongoose');
  var Project = mongoose.model('Project');
  
  Project.findById(req.params.id, function(err, project) {
    if (err || !project) {
      return res.status(404).send('Projekt nije pronađen');
    }
    
    if (project.voditelj.toString() === req.session.userId) {
      return next();
    }
    
    res.status(403).send('Nemate ovlasti za ovu akciju');
  });
};

// Middleware za provjeru je li korisnik voditelj ili član projekta
module.exports.isProjectMember = function(req, res, next) {
  var mongoose = require('mongoose');
  var Project = mongoose.model('Project');
  
  Project.findById(req.params.id, function(err, project) {
    if (err || !project) {
      return res.status(404).send('Projekt nije pronađen');
    }
    
    var userId = req.session.userId;
    var isLeader = project.voditelj.toString() === userId;
    var isMember = project.clanoviTima.some(function(member) {
      return member.toString() === userId;
    });
    
    if (isLeader || isMember) {
      req.isLeader = isLeader;
      return next();
    }
    
    res.status(403).send('Nemate ovlasti za ovu akciju');
  });
};

// Middleware za dodavanje korisnika u lokalne varijable
module.exports.setUserLocals = function(req, res, next) {
  if (req.session && req.session.userId) {
    var mongoose = require('mongoose');
    var User = mongoose.model('User');
    
    User.findById(req.session.userId, function(err, user) {
      if (user) {
        res.locals.currentUser = user;
        res.locals.isLoggedIn = true;
      }
      next();
    });
  } else {
    res.locals.currentUser = null;
    res.locals.isLoggedIn = false;
    next();
  }
};
