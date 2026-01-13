import React, { useState } from 'react';
import './App.css';
import { Container } from 'components/Container';
import { TheHeader } from 'components/TheHeader';
import { Search } from 'components/Search';
import { UserCard } from 'components/UserCard';

import { defaultUser } from 'mock';
import { GithubError, GithubUser, LocalGithubUser } from 'types';
import { isGitHubUser } from 'utils/typeguards';
import { extractLocalUser } from 'utils/exract-local-user';

const BASE_URL = 'https://api.github.com/users/';

function App() {
  const [user, setUser] = useState<LocalGithubUser | null>(defaultUser);

  const fetchUser = async (username: string) => {
    const url = BASE_URL + username;

    const res = await fetch(url);
    const user = (await res.json()) as GithubUser | GithubError;
    if (isGitHubUser(user)) {
      setUser(extractLocalUser(user));
    } else {
      setUser(null);
    }
  };

  return (
    <Container>
      <TheHeader />
      <Search hasError={!user} onSubmit={fetchUser} />
      {user && <UserCard {...user} />}
    </Container>
  );
}

export default App;
