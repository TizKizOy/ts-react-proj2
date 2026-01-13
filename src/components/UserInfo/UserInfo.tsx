import { ReactComponent as CompanyIcon } from '../../assets/icon-company.svg';
import { ReactComponent as LocationIcon } from '../../assets/icon-location.svg';
import { ReactComponent as TwitterIcon } from '../../assets/icon-twitter.svg';
import { ReactComponent as BlogIcon } from '../../assets/icon-website.svg';

import { LocalGithubUser } from 'types';
import styles from './UserInfo.module.scss';
import { InfoItem, InfoItemProps } from 'components/InfoItem';

interface UserInfoProps
  extends Pick<
    LocalGithubUser,
    'blog' | 'company' | 'location' | 'twitterUsername'
  > {}

export const UserInfo = ({
  blog,
  company,
  location,
  twitterUsername,
}: UserInfoProps) => {
  const items: InfoItemProps[] = [
    {
      icon: <LocationIcon />,
      text: location,
    },
    {
      icon: <BlogIcon />,
      text: blog,
      isLink: true,
    },
    {
      icon: <TwitterIcon />,
      text: twitterUsername,
    },
    {
      icon: <CompanyIcon />,
      text: company,
    },
  ];

  return (
    <div className={styles.userInfo}>
      {items.map((el, index) => (
        <InfoItem {...el} key={index} />
      ))}
    </div>
  );
};
