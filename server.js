// 導入 express
const express = require("express");
const app = express();
const fetch = require("node-fetch");

// middleware
app.set("view engine", "ejs");
app.use(express.static("public"));

// pages
// 搜尋頁面
app.get("/", (req, res) => {
  // checkpoint

  // render
  res.render("index");
});

// loading頁面

// 結果頁面
app.get("/search", async (req, res) => {
  const breed = req.query.breed;

  // api提取檔案
  const response = await fetch(`https://dog.ceo/api/breeds/image/random/8`);
  const data = await response.json();
  const images = data.message;

  // check point
  console.log("url decoding...");
  // console.log(images);
  console.log("breed:", breed);

  // render
  res.render("results", {
    breed: breed,
    images: images,
  });
});

// port
app.listen(3000, () => {
  console.log("port is listening on 3000");
});
