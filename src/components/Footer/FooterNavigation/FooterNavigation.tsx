import { Link } from 'react-scroll';

import styles from './FooterNavigation.module.scss';
import { useTranslation } from 'react-i18next';

const firstItemsNavigation = [
  { name: 'WhatWeDo' },
  { name: 'OrganicGoods' },
  { name: 'ArticlesAndTips' }
];

const secondItemsNavigation = [
  { name: 'FarmLocationsMap' },
  { name: 'OurPartners' },
  { name: 'Footer' }
];

export const FooterNavigation = () => {
  const { t } = useTranslation('Footer');
  return (
    <nav className={styles.navigation}>
      <div className={styles.listWrapper}>
        <ul className={styles.list}>
        {firstItemsNavigation.map(({ name }) => (
          <li key={name}>
            <Link
              to={name}
              smooth="true"
              duration={50}
              // offset={0}
              className={styles.link}
                           
            >
              {t(name)}
            </Link>
          </li>
        ))}
      </ul>
      <ul className={styles.list}>
        {secondItemsNavigation.map(({ name }) => (
          <li key={name}>
            <Link
              to={name}
              smooth="true"
              duration={50}
              // offset={0}
              className={styles.link}
            >
              {t(name)}
            </Link>
          </li>
        ))}
      </ul>
      </div>
     </nav>
  );
};
