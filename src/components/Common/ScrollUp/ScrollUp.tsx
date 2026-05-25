import { useEffect, useState } from 'react';
import Arrow from '../../../assets/icons/arrow_swiper.svg?react';
import style from './ScrollUp.module.scss';
import { animateScroll as scroll } from 'react-scroll';

export const ScrollUp = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisible = () => {
    if (window.scrollY > 500) {
      setIsVisible(true);
    } else setIsVisible(false);
  };
  useEffect(() => {
    window.addEventListener('scroll', toggleVisible);
    return () => {
      window.removeEventListener('scroll', toggleVisible);
    };
  }, []);

  return (
    <button
      type="button"
      aria-label="button scroll to top"
      className={`${style.scrollButton} ${isVisible ? '' : style.hide} scrollsButtonsGeneral`}
      onClick={() => scroll.scrollToTop()}
    >
      <Arrow className={`${style.scrollArrow} swiperIcon`} />
    </button>
  );
};
