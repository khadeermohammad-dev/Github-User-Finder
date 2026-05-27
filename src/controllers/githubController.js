const githubService = require("../services/githubServices");
const formatUser = require("../utils/formatUser");

const searchUser = async (req, res) => {
  try {
    const username = req.params.username;

    const userData = await githubService.searchUser(username);

    const formattedUser = formatUser(userData);

    res.json(formattedUser);
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

const getUserRepos = async (req, res) => {
  try {
    const username = req.params.username;

    const repos = await githubService.getUserRepos(username);

    res.json(repos);
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  searchUser,
  getUserRepos,
};
