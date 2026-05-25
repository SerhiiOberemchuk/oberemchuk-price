import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMediaQuery } from 'react-responsive';

import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import './swiperStyle.scss';

import style from './Hero.module.scss';
import ArrowIcon from '../../assets/icons/arrow_swiper24x24.svg?react';
import {
  imageSources,
  vectorSources,
} from '../../assets/images/Hero/heroImageSources';

export const Hero = () => {
  const [isFirstSlide, setIsFirstSlide] = useState(true);
  const [isLastSlide, setIsLastSlide] = useState(false);
  const { t } = useTranslation('Hero');

  const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
  const isDesktop = useMediaQuery({ query: '(min-width: 1264px)' });

  const deviceType = isMobile ? 'mobile' : isDesktop ? 'desktop' : 'tablet';

  const checkSlide = swiper => {
    setIsFirstSlide(swiper.isBeginning);
    setIsLastSlide(swiper.isEnd);
  };

  return (
    <section className={style.heroSection}>
      <Swiper
        className={'swiper-first'}
        aria-label="swiper baners organic company"
        speed={2000}
        modules={[Navigation, Autoplay, Pagination]}
        navigation={{
          prevEl: `.${style.customPrevButtonBuner}`,
          nextEl: `.${style.customNextButtonBuner}`,
        }}
        pagination={{ clickable: true }}
        onSlideChange={checkSlide}
      >
        {imageSources[deviceType].map((slide, index) => (
          <SwiperSlide key={index}>
            <img
              src={slide}
              alt="organic baner"
              className={style.mainImage}
              loading="lazy"
            />
          </SwiperSlide>
        ))}
      </Swiper>
      <button
        type="button"
        className={`${style.customPrevButtonBuner} ${isFirstSlide ? style.disable : ''} scrollsButtonsGeneral`}
        aria-label="Previous banner"
        disabled={isFirstSlide}
      >
        <ArrowIcon className="swiperIcon" />
      </button>
      <button
        type="button"
        className={`${style.customNextButtonBuner} ${isLastSlide ? style.disable : ''} scrollsButtonsGeneral`}
        aria-label="Next banner"
        disabled={isLastSlide}
      >
        <ArrowIcon className="swiperIcon" />
      </button>
      <div className={style.heroTextBox}>
        <h1
          className={`${style.mainText} ${isFirstSlide ? style.firstSlide : ''}`}
        >
          {t('H1')}
        </h1>
        <p className={style.secondText}>{t('paragraf')}</p>
      </div>
      <img
        src={vectorSources[deviceType]}
        alt="Decorative vector image"
        className={style.bottomImage}
      />
    </section>
  );
};
