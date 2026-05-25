import { useTranslation } from 'react-i18next';
import css from './SupportTheProject.module.scss';

export const SupportTheProject = () => {
  const { t } = useTranslation('SupportTheProject');
  return (
    <>
      <a href="#ArticlesAndTips" className={css.link}>
        {t('SupportTheProject')}
      </a>
    </>
  );
};
