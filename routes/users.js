const express = require('express');
const router = express.Router();
const passport = require('passport');
const User = require('../models/user');
const { users } = require('../data');

// Register
router.get('/register', (req, res) => {
  res.render('register', { title: 'Register' });
});

router.post('/register', async (req, res) => {
  const { username, password, fullName, country, dietaryPreference } = req.body;
  try {
    const existingUser = users.find(u => u.username === username);
    if (existingUser) {
      req.flash('error', 'Username already exists');
      return res.redirect('/register');
    }
    const user = await User.register(username, password, fullName, country, dietaryPreference);
    users.push(user);
    req.login(user, (err) => {
      if (err) {
        req.flash('error', err.message);
        return res.redirect('/register');
      }
      req.flash('success', 'Welcome to Recipe App!');
      res.redirect('/recipes');
    });
  } catch (err) {
    req.flash('error', err.message);
    res.redirect('/register');
  }
});

// Login
router.get('/login', (req, res) => {
  res.render('login', { title: 'Login' });
});

router.post('/login', passport.authenticate('local', {
  successRedirect: '/recipes',
  failureRedirect: '/login',
  failureFlash: true
}), (req, res) => {});

// Logout
router.get('/logout', (req, res) => {
  req.logout((err) => {
    if (err) { return next(err); }
    req.flash('success', 'Logged out successfully!');
    res.redirect('/recipes');
  });
});

module.exports = router;