var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  // Ako je korisnik prijavljen, preusmjeri na projekte
  if (req.session && req.session.userId) {
    res.redirect('/projects');
  } else {
    // Inače prikaži početnu stranicu sa linkovima za login/register
    res.redirect('/auth/login');
  }
});

module.exports = router;
