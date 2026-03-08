const { runParser } = require("../services/parser");
const Product = require("../models/Product");
const User = require("../models/User");

exports.addProduct = async (req, res) => {
  try {
    const { url, telegramId, username } = req.body;
    const data = await runParser(url);
    const product = await Product.findOneAndUpdate(
      { fullNameOfProduct: data.fullNameOfProduct },
      { ...data, url, lastParsed: new Date() },
      { upsert: true, new: true },
    );
    console.log(telegramId, username);

    if (telegramId) {
      await User.findOneAndUpdate(
        { telegramId },
        {
          username,
          $addToSet: { savedProducts: product._id },
        },
        { upsert: true },
      );
    }

    if (username) {
      await User.findOneAndUpdate(
        { username },
        {
          $addToSet: { savedProducts: product._id },
        },
        { upsert: true },
      );
    }

    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({ err: err.message });
    console.log(err);
  }
};

exports.getUser = async (username) => {
  const user = await User.findOne({ username: username });
  return user ? user : false;
};

exports.getUserProducts = async (req, res) => {
  try {
    // 3000/?telegramId=''&username=''
    const { telegramId, username } = req.query;
    let searchQuery = {};

    if (telegramId) {
      searchQuery.telegramId = Number(telegramId);
    } else if (username) {
      searchQuery.username = username;
    } else {
      return res
        .status(400)
        .json({ err: "Вкажіть Телеграм айді або юзернейм" });
    }

    const user = await User.findOne(searchQuery).populate("savedProducts");
    if (!user) {
      res.status(400).json({ err: "Користувача не знайдено" });
    }
    res.status(200).json(user.savedProducts);
  } catch (err) {
    res.status(500).json({ err: err.message });
    console.log(err);
  }
};

exports.removeProduct = async (req, res) => {
  try {
    const { productId } = req.params;

    const { telegramId, username } = req.query;

    let searchQuery = {};

    if (telegramId) {
      searchQuery.telegramId = Number(telegramId);
    } else if (username) {
      searchQuery.username = username;
    } else {
      return res
        .status(400)
        .json({ err: "Вкажіть Телеграм айді або юзернейм" });
    }

    const updatedUser = await User.findOneAndUpdate(
      searchQuery,
      { $pull: { savedProducts: productId } },
      { new: true },
    );

    if (!updatedUser) {
      return res
        .status(400)
        .json({ err: "Вкажіть Телеграм айді або юзернейм" });
    }

    return res.status(200).json({ sucsses: true, message: "Товар видаоено" });
  } catch (err) {
    res.status(500).json({ err: err.message });
    console.log("Помилка видалення товару", err);
  }
};

exports.getProduct = async (req, res) => {
  const { productId } = req.params;
  const product = await Product.findOne({ _id: productId });
  return res.json(product);
};
