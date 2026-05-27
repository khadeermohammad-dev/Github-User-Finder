const formatUser = (user) => {
  return {
    name: user.name,
    username: user.login,
    bio: user.bio,
    followers: user.followers,
    following: user.following,
    publicRepos: user.public_repos,
    profile: user.html_url,
    avatar: user.avatar_url,
  };
};

module.exports = formatUser;
