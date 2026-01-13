import { UserStat } from 'components/UserStat';
import styles from './UserCard.module.scss';
import { LocalGithubUser } from 'types';
import { UserTitle } from 'components/UserTitle';
import { UserInfo } from 'components/UserInfo';

interface UserCardProps extends LocalGithubUser {}

export const UserCard = (props: UserCardProps) => {
  return (
    <div className={styles.userCard}>
      <img src={props.avatarUrl} alt={props.login} className={styles.avatar} />
      <UserTitle
        createdAt={props.createdAt}
        login={props.login}
        name={props.name}
      />
      <p className={`${styles.bio}${props.bio ? '' : `${styles.empty}`}`}>
        {props.bio || 'This profile has no bio'}
      </p>
      <UserStat
        publicRepos={props.publicRepos}
        followers={props.followers}
        following={props.following}
      />
      <UserInfo
        blog={props.blog}
        company={props.company}
        location={props.location}
        twitterUsername={props.twitterUsername}
      />
    </div>
  );
};
