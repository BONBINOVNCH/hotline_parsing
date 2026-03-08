const User = require("../models/User");
const jwt = require("jsonwebtoken");

class authController {
  async registration(req, res) {
    try {
      console.log(req.body);
      const { username, password, email } = req.body;
      const candidate = await User.findOne({ username });

      if (candidate) {
        return res.json({ message: "User already exist", allow: false });
      }

      if (!username || !password) {
        return res.json({ message: "Заповніть усі поля", allow: false });
      }

      const user = new User({
        username: username,
        password: password,
        email: email,
      });
      console.log(user);
      await user.save();

      return res.json({ message: "Registration complete", allow: true });
    } catch (e) {
      console.log(e);
    }
  }

  async login(req, res) {
    try {
      const { username, password, email } = req.body;
      const user = await User.findOne({ username });

      if (!user) {
        return res.json({
          message: `Користувача ${username} не знайдено`,
          allow: false,
        });
      }

      if (password != user.password) {
        return res.json({ message: "Пароль не вірний", allow: false });
      }

      if (!username || !password) {
        return res.json({ message: "Заповніть усі поля", allow: false });
      }

      return res.json({ message: "Login complete", allow: true });
    } catch (e) {
      console.log(e);
    }
  }
}

module.exports = new authController();
