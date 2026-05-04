class Recipe {
  constructor(dishName, ingredients, cookingTime, difficulty, instructions, userId) {
    this.dishName = dishName;
    this.ingredients = ingredients;
    this.cookingTime = cookingTime;
    this.difficulty = difficulty;
    this.instructions = instructions;
    this.user = userId;
    this.id = Date.now().toString(); // simple id
  }
}

module.exports = Recipe;