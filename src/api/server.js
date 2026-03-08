const express = require("express");
const path = require("path");
const cors = require("cors");
const productController = require("./controllers/productController");
const authController = require("../api/controllers/authController");

const app = express();
app.use(express.json());
app.use(cors());

app.use(express.static("public"));

app.post("/api/products", productController.addProduct);
app.post("/api/registration", authController.registration);
app.post("/api/login", authController.login);
app.get("/api/products/", productController.getUserProducts);
// app.patch("/api/products/add", productController.addProductId);

app.get("/main", (req, res) => {
  res.sendFile(path.join(__dirname, "../../public/main.html"));
});

app.get("/api/products/:productId/", productController.getProduct);
app.delete("/api/products/:productId/", productController.removeProduct);

const startServer = (port) => {
  app.listen(port, () => console.log(`API strted on addres localhost:${port}`));
};

module.exports = { startServer };
