var express = require('express'),
    router = express.Router(),
    mongoose = require('mongoose'),
    bodyParser = require('body-parser'),
    methodOverride = require('method-override'),
    auth = require('../middleware/auth');

router.use(bodyParser.urlencoded({ extended: true }))
router.use(methodOverride(function(req, res){
      if (req.body && typeof req.body === 'object' && '_method' in req.body) {
        var method = req.body._method
        delete req.body._method
        return method
      }
}))

// Stranica sa projektima gdje je korisnik voditelj
router.get('/moji-projekti', auth.isLoggedIn, function(req, res) {
    mongoose.model('Project')
      .find({ voditelj: req.session.userId, arhiviran: false })
      .populate('voditelj')
      .populate('clanoviTima')
      .exec(function (err, projects) {
        if (err) {
            return console.error(err);
        } else {
            res.render('projects/moji-projekti', {
                title: 'Moji projekti',
                projects: projects
            });
        }
    });
});

// Stranica sa projektima gdje je korisnik član
router.get('/clan-projekata', auth.isLoggedIn, function(req, res) {
    mongoose.model('Project')
      .find({ clanoviTima: req.session.userId, arhiviran: false })
      .populate('voditelj')
      .populate('clanoviTima')
      .exec(function (err, projects) {
        if (err) {
            return console.error(err);
        } else {
            res.render('projects/clan-projekata', {
                title: 'Projekti gdje sam član',
                projects: projects
            });
        }
    });
});

// Stranica sa arhiviranim projektima
router.get('/arhiva', auth.isLoggedIn, function(req, res) {
    mongoose.model('Project')
      .find({ 
        $or: [
          { voditelj: req.session.userId },
          { clanoviTima: req.session.userId }
        ],
        arhiviran: true 
      })
      .populate('voditelj')
      .populate('clanoviTima')
      .exec(function (err, projects) {
        if (err) {
            return console.error(err);
        } else {
            res.render('projects/arhiva', {
                title: 'Arhiva projekata',
                projects: projects
            });
        }
    });
});

// GET all projects
router.route('/')
    .get(auth.isLoggedIn, function(req, res, next) {
        mongoose.model('Project')
          .find({ arhiviran: false })
          .populate('voditelj')
          .populate('clanoviTima')
          .exec(function (err, projects) {
              if (err) {
                  return console.error(err);
              } else {
                  res.format({
                    html: function(){
                        res.render('projects/index', {
                              title: 'Svi projekti',
                              projects: projects
                          });
                    },
                    json: function(){
                        res.json(projects);
                    }
                });
              }     
        });
    })
    // POST new project
    .post(auth.isLoggedIn, function(req, res) {
        var naziv = req.body.naziv;
        var opis = req.body.opis;
        var cijena = req.body.cijena;
        var obavljeniPoslovi = req.body.obavljeniPoslovi;
        var datumPocetka = req.body.datumPocetka;
        var datumZavrsetka = req.body.datumZavrsetka;
        
        mongoose.model('Project').create({
            naziv: naziv,
            opis: opis,
            cijena: cijena,
            obavljeniPoslovi: obavljeniPoslovi,
            datumPocetka: datumPocetka,
            datumZavrsetka: datumZavrsetka,
            voditelj: req.session.userId,
            clanoviTima: [],
            arhiviran: false
        }, function (err, project) {
              if (err) {
                  res.send("Došlo je do greške prilikom dodavanja projekta u bazu.");
              } else {
                  console.log('POST creating new project: ' + project);
                  res.format({
                    html: function(){
                        res.location("projects");
                        res.redirect("/projects");
                    },
                    json: function(){
                        res.json(project);
                    }
                });
              }
        })
    });

// GET New Project page
router.get('/new', auth.isLoggedIn, function(req, res) {
    res.render('projects/new', { title: 'Dodaj novi projekt' });
});

// GET stranica za uređivanje obavljenih poslova (za članove)
router.get('/:id/uredi-obavljene-poslove', auth.isLoggedIn, auth.isProjectMember, function(req, res) {
    mongoose.model('Project')
      .findById(req.id)
      .populate('voditelj')
      .populate('clanoviTima')
      .exec(function (err, project) {
        if (err) {
            console.log('GET Error: There was a problem retrieving: ' + err);
        } else {
            res.render('projects/uredi-obavljene-poslove', {
                title: 'Uredi obavljene poslove',
                project: project
            });
        }
    });
});

// Route middleware to validate :id
router.param('id', function(req, res, next, id) {
    mongoose.model('Project').findById(id, function (err, project) {
        if (err) {
            console.log(id + ' was not found');
            res.status(404)
            var err = new Error('Not Found');
            err.status = 404;
            res.format({
                html: function(){
                    next(err);
                 },
                json: function(){
                       res.json({message : err.status  + ' ' + err});
                 }
            });
        } else {
            req.id = id;
            next(); 
        } 
    });
});

// GET individual project
router.route('/:id')
  .get(auth.isLoggedIn, function(req, res) {
    mongoose.model('Project')
      .findById(req.id)
      .populate('voditelj')
      .populate('clanoviTima')
      .exec(function (err, project) {
      if (err) {
        console.log('GET Error: There was a problem retrieving: ' + err);
      } else {
        console.log('GET Retrieving ID: ' + project._id);
        
        // Provjeri je li korisnik voditelj ili član
        var isLeader = project.voditelj._id.toString() === req.session.userId;
        var isMember = project.clanoviTima.some(function(member) {
          return member._id.toString() === req.session.userId;
        });
        
        res.format({
          html: function(){
              res.render('projects/show', {
                project: project,
                isLeader: isLeader,
                isMember: isMember
              });
          },
          json: function(){
              res.json(project);
          }
        });
      }
    });
  });

// GET edit project page
router.get('/:id/edit', auth.isLoggedIn, auth.isProjectLeader, function(req, res) {
    mongoose.model('Project')
      .findById(req.id)
      .populate('voditelj')
      .populate('clanoviTima')
      .exec(function (err, project) {
        if (err) {
            console.log('GET Error: There was a problem retrieving: ' + err);
        } else {
            console.log('GET Retrieving ID: ' + project._id);
            
            // Dohvati sve korisnike za dodavanje članova tima
            mongoose.model('User').find({}, function(err, users) {
                res.format({
                    html: function(){
                           res.render('projects/edit', {
                              title: 'Uredi projekt',
                              project: project,
                              users: users
                          });
                     },
                     json: function(){
                           res.json(project);
                     }
                });
            });
        }
    });
});

// PUT update a project by ID
router.put('/:id/edit', auth.isLoggedIn, auth.isProjectLeader, function(req, res) {
    var naziv = req.body.naziv;
    var opis = req.body.opis;
    var cijena = req.body.cijena;
    var obavljeniPoslovi = req.body.obavljeniPoslovi;
    var datumPocetka = req.body.datumPocetka;
    var datumZavrsetka = req.body.datumZavrsetka;

    mongoose.model('Project').findById(req.id, function (err, project) {
        project.update({
            naziv: naziv,
            opis: opis,
            cijena: cijena,
            obavljeniPoslovi: obavljeniPoslovi,
            datumPocetka: datumPocetka,
            datumZavrsetka: datumZavrsetka
        }, function (err, projectID) {
          if (err) {
              res.send("Došlo je do problema prilikom ažuriranja projekta.");
          }
          else {
                  res.format({
                      html: function(){
                           res.redirect("/projects/" + project._id);
                      },
                    json: function(){
                           res.json(project);
                     }
                  });
           }
        })
    });
});

// PUT update obavljeni poslovi (samo za članove)
router.put('/:id/obavljeni-poslovi', auth.isLoggedIn, auth.isProjectMember, function(req, res) {
    var obavljeniPoslovi = req.body.obavljeniPoslovi;

    mongoose.model('Project').findById(req.id, function (err, project) {
        project.update({
            obavljeniPoslovi: obavljeniPoslovi
        }, function (err, projectID) {
          if (err) {
              res.send("Došlo je do problema prilikom ažuriranja projekta.");
          }
          else {
                  res.format({
                      html: function(){
                           res.redirect("/projects/" + project._id);
                      },
                    json: function(){
                           res.json(project);
                     }
                  });
           }
        })
    });
});

// PUT arhiviraj projekt
router.put('/:id/arhiviraj', auth.isLoggedIn, auth.isProjectLeader, function(req, res) {
    mongoose.model('Project').findById(req.id, function (err, project) {
        project.update({
            arhiviran: true
        }, function (err, projectID) {
          if (err) {
              res.send("Došlo je do problema prilikom arhiviranja projekta.");
          }
          else {
                  res.format({
                      html: function(){
                           res.redirect("/projects/moji-projekti");
                      },
                    json: function(){
                           res.json(project);
                     }
                  });
           }
        })
    });
});

// DELETE a project by ID
router.delete('/:id/edit', auth.isLoggedIn, auth.isProjectLeader, function (req, res){
    mongoose.model('Project').findById(req.id, function (err, project) {
        if (err) {
            return console.error(err);
        } else {
            project.remove(function (err, project) {
                if (err) {
                    return console.error(err);
                } else {
                    console.log('DELETE removing ID: ' + project._id);
                    res.format({
                          html: function(){
                               res.redirect("/projects");
                         },
                        json: function(){
                               res.json({message : 'deleted',
                                   item : project
                               });
                         }
                      });
                }
            });
        }
    });
});

// POST dodaj člana tima
router.post('/:id/members', auth.isLoggedIn, auth.isProjectLeader, function(req, res) {
    var userId = req.body.userId;

    mongoose.model('Project').findById(req.id, function (err, project) {
        if (err) {
            res.send("Došlo je do greške prilikom dodavanja člana tima.");
        } else {
            // Provjeri je li korisnik već član
            var isMember = project.clanoviTima.some(function(member) {
                return member.toString() === userId;
            });
            
            if (isMember) {
                res.send("Korisnik je već član ovog projekta.");
                return;
            }
            
            project.clanoviTima.push(userId);
            
            project.save(function (err) {
                if (err) {
                    res.send("Došlo je do greške prilikom spremanja člana tima.");
                } else {
                    res.redirect("/projects/" + project._id + "/edit");
                }
            });
        }
    });
});

// DELETE ukloni člana tima
router.delete('/:id/members/:memberId', auth.isLoggedIn, auth.isProjectLeader, function(req, res) {
    mongoose.model('Project').findById(req.id, function (err, project) {
        if (err) {
            return console.error(err);
        } else {
            project.clanoviTima.pull(req.params.memberId);
            project.save(function (err) {
                if (err) {
                    return console.error(err);
                } else {
                    res.redirect("/projects/" + project._id + "/edit");
                }
            });
        }
    });
});

module.exports = router;
