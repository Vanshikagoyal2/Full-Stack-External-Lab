const express = require('express');
const router = express.Router();
const Recipe = require('../models/recipe');
const { users, recipes } = require('../data');

// Middleware to check if logged in
function isLoggedIn(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  req.flash('error', 'You must be logged in to do that!');
  res.redirect('/login');
}

// GET /recipes
router.get('/', (req, res) => {
  const recipesWithUsers = recipes.map(recipe => {
    const user = users.find(u => u.id === recipe.user);
    return { ...recipe, user };
  });
  res.render('index', { recipes: recipesWithUsers, currentUser: req.user, title: 'Recipes' });
});

// GET /recipe/new
router.get('/new', isLoggedIn, (req, res) => {
  res.render('new-recipe', { currentUser: req.user, title: 'New Recipe' });
});

// POST /recipe
router.post('/', isLoggedIn, (req, res) => {
  const { dishName, ingredients, cookingTime, difficulty, instructions } = req.body;
  const newRecipe = new Recipe(dishName, ingredients, parseInt(cookingTime), difficulty, instructions, req.user.id);
  recipes.push(newRecipe);
  req.flash('success', 'Recipe created successfully!');
  res.redirect('/recipes');
});

// GET /recipes/:id
router.get('/:id', (req, res) => {
  const recipe = recipes.find(r => r.id === req.params.id);
  if (!recipe) {
    req.flash('error', 'Recipe not found');
    return res.redirect('/recipes');
  }
  const user = users.find(u => u.id === recipe.user);
  res.render('show-recipe', { recipe: { ...recipe, user }, currentUser: req.user, title: recipe.dishName });
});

// GET /recipes/:id/edit
router.get('/:id/edit', isLoggedIn, (req, res) => {
  const recipe = recipes.find(r => r.id === req.params.id);
  if (!recipe) {
    req.flash('error', 'Recipe not found');
    return res.redirect('/recipes');
  }
  if (recipe.user !== req.user.id) {
    req.flash('error', 'You do not have permission to edit this recipe');
    return res.redirect('/recipes');
  }
  res.render('edit-recipe', { recipe, currentUser: req.user, title: 'Edit Recipe' });
});

// PUT /recipes/:id
router.put('/:id', isLoggedIn, (req, res) => {
  const recipe = recipes.find(r => r.id === req.params.id);
  if (!recipe) {
    req.flash('error', 'Recipe not found');
    return res.redirect('/recipes');
  }
  if (recipe.user !== req.user.id) {
    req.flash('error', 'You do not have permission to edit this recipe');
    return res.redirect('/recipes');
  }
  const { ingredients, cookingTime, difficulty, instructions } = req.body;
  recipe.ingredients = ingredients;
  recipe.cookingTime = parseInt(cookingTime);
  recipe.difficulty = difficulty;
  recipe.instructions = instructions;
  req.flash('success', 'Recipe updated successfully!');
  res.redirect('/recipes/' + req.params.id);
});

// DELETE /recipes/:id
router.delete('/:id', isLoggedIn, (req, res) => {
  const index = recipes.findIndex(r => r.id === req.params.id);
  if (index === -1) {
    req.flash('error', 'Recipe not found');
    return res.redirect('/recipes');
  }
  const recipe = recipes[index];
  if (recipe.user !== req.user.id) {
    req.flash('error', 'You do not have permission to delete this recipe');
    return res.redirect('/recipes');
  }
  recipes.splice(index, 1);
  req.flash('success', 'Recipe deleted successfully!');
  res.redirect('/recipes');
});

module.exports = router;