const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

const url = "mongodb://andre_db:kuuhaku10@ac-wc7ymzx-shard-00-00.n0b8jdr.mongodb.net:27017,ac-wc7ymzx-shard-00-01.n0b8jdr.mongodb.net:27017,ac-wc7ymzx-shard-00-02.n0b8jdr.mongodb.net:27017/?ssl=true&replicaSet=atlas-11imsy-shard-0&authSource=admin&appName=ClusterAndre"
mongoose.connect(url)
.then(() => console.log("Berhasil terhubung"))
.catch(err => console.log(`Gagal terhubung :${err}`));

app.get("/", (req, res) => {
  res.send("Ride Hailing API Running");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});