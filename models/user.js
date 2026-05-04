const bcrypt = require('bcrypt');

class User {
  constructor(username, password, fullName, country, dietaryPreference) {
    this.username = username;
    this.password = password;
    this.fullName = fullName;
    this.country = country;
    this.dietaryPreference = dietaryPreference;
    this.id = Date.now().toString(); // simple id
  }

  static async register(username, password, fullName, country, dietaryPreference) {
    const hashedPassword = await bcrypt.hash(password, 10);
    return new User(username, hashedPassword, fullName, country, dietaryPreference);
  }

  async validatePassword(password) {
    return await bcrypt.compare(password, this.password);
  }
}

module.exports = User;