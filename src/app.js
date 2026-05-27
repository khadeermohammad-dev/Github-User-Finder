const cors = require("cors");

const express = require("express");
const githubController = require("./controllers/githubController");

const app = express();
app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.send("GitHub User Finder API is running");
});

app.get("/user/:username", githubController.searchUser);
app.get("/user/:username/repos", githubController.getUserRepos);

module.exports = app;
