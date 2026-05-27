const searchUser = async (username) => {
  const response = await fetch(`https://api.github.com/users/${username}`);

  if (!response.ok) {
    throw new Error("User not found");
  }

  const data = await response.json();
  return data;
};

const getUserRepos = async (username) => {
  const response = await fetch(
    `https://api.github.com/users/${username}/repos`,
  );

  if (!response.ok) {
    throw new Error("Repos not found");
  }

  const data = await response.json();
  return data;
};

module.exports = {
  searchUser,
  getUserRepos,
};
