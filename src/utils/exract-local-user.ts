import { GithubUser, LocalGithubUser } from 'types';

export const extractLocalUser = (user: GithubUser): LocalGithubUser => ({
  login: user.login,
  avatarUrl: user.avatar_url,
  name: user.name,
  company: user.company,
  blog: user.blog,
  location: user.location,
  bio: user.bio,
  twitterUsername: user.twitter_username,
  publicRepos: user.public_repos,
  followers: user.followers,
  following: user.following,
  createdAt: user.created_at,
});
