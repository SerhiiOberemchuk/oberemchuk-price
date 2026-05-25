// import { animateScroll as scroll } from 'react-scroll';
import { Container } from '../Common/Container/Container';
import { LogoOrganic } from '../Common/Logo/LogoOrganic';

import Facebook from '../../assets/icons/facebook.svg?react';
import Linkedin from '../../assets/icons/linkedin.svg?react';
import Instagram from '../../assets/icons/instagram.svg?react';
import Telegram from '../../assets/icons/telegram.svg?react';
import { useTranslation } from 'react-i18next';

import styles from './Footer.module.scss';
import { SupportTheProject } from '../Common/SupportTheProject/SupportTheProject';
import { FooterNavigation } from './FooterNavigation/FooterNavigation';

export const Footer = () => {
  const { t } = useTranslation('Footer');

  return (
    <footer id="Footer" className={styles.footer}>
      <Container>
        <div className={styles.footerWrapper}>
          <div className={styles.footerLogoSocials}>
            <div className={styles.wrapperMobile}>
              <LogoOrganic />
              <div className={styles.supportMobile}>
                <SupportTheProject />
              </div>
            </div>

            <div className={styles.footerSocialsTablet}>
              <a href="#Footer" aria-label="Demo Facebook link">
                <Facebook className={styles.social} />
              </a>
              <a href="#Footer" aria-label="Demo LinkedIn link">
                <Linkedin className={styles.social} />
              </a>
              <a href="#Footer" aria-label="Demo Instagram link">
                <Instagram className={styles.social} />
              </a>
              <a href="#Footer" aria-label="Demo Telegram link">
                <Telegram className={styles.social} />
              </a>
            </div>
          </div>
          <div className={styles.footerNavigation}>
            <FooterNavigation />
          </div>
          <div className={styles.footerContacts}>
            <div className={styles.supportTablet}>
              <SupportTheProject />
            </div>
            <address className={styles.contacts}>
              <ul>
                <li className={styles.phone}>
                  <a href="tel:+380000000001">+380 00 000 00 01</a>
                </li>
                <li className={styles.phone}>
                  <a href="tel:+380000000002">+380 00 000 00 02</a>
                </li>
              </ul>
            </address>
            <div className={styles.email}>
              <a href="mailto:hello@verdemarket.example">
                hello@verdemarket.example
              </a>
            </div>
          </div>
          <div className={styles.footerSocialsMobile}>
            <a href="#Footer" aria-label="Demo Facebook link">
              <Facebook className={styles.social} />
            </a>
            <a href="#Footer" aria-label="Demo LinkedIn link">
              <Linkedin className={styles.social} />
            </a>
            <a href="#Footer" aria-label="Demo Instagram link">
              <Instagram className={styles.social} />
            </a>
            <a href="#Footer" aria-label="Demo Telegram link">
              <Telegram className={styles.social} />
            </a>
          </div>
        </div>

        <div className={styles.policy}>
          <a href="#Footer">{t('Policy')}</a>
          <span>|</span>
          <a href="#Footer">{t('Rules')}</a>

          <p className={styles.created}>
            {t('Created')}
            <a href="#Footer">{t('DevelopLink')}</a>
            {t('Year')}
            <span>{t('Rights')}</span>
          </p>
        </div>
      </Container>
    </footer>
  );
};
