import { LogoOrganic } from '../../Common/Logo/LogoOrganic';
import { SupportTheProject } from '../../Common/SupportTheProject/SupportTheProject';
import { Navigation } from '../Navigation/Navigation';
import { SelectLanguage } from '../SelectLanguage/SelectLanguage';
import CloseIcon from '../../../assets/icons/closeIcon.svg?react';

import styles from './MenuStyle.module.scss';

export const MobileMenu = ({ isMenu }) => {
  return (
    <div className={styles.menuSection} onClick={isMenu}>
      <div className={styles.menu} onClick={e => e.stopPropagation()}>
        <div className={styles.menuContent}>
          <button
            type="button"
            onClick={isMenu}
            className={styles.closeMenu}
            aria-label="button close mobile menu"
          >
            <CloseIcon className={styles.iconClose} />
          </button>
          <LogoOrganic />
          <Navigation css={styles} onClick={isMenu} />
          <div className={styles.supportBox}>
            <SupportTheProject />
            <SelectLanguage openingDirection="top" />
          </div>
        </div>
      </div>
    </div>
  );
};
