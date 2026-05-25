import { ComposableMap, Geographies, Geography } from 'react-simple-maps';
import { useTranslation } from 'react-i18next';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { specialStyle, regionStyle } from './styleRegions';
import mapData from './ukrainegeojson1.json';
import style from './mapStyles.module.scss';
import { Container } from '../Common/Container/Container';
import ArrowIcon from '../../assets/icons/arrow_swiper24x24.svg?react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import './customStyleMap.scss';
const regionsArrey = [
  [
    'Volyn',
    'Rivne',
    "L'viv",
    'Ternopil',
    "Khmel'nyts'kyy",
    'Zakarpattia',
    "Ivano-Frankivs'k",
    'Chernivtsi',
  ],
  [
    'Zhytomyr',
    'Vinnytsya',
    'Kiev',
    'Cherkasy',
    'Kirovohrad',
    'Chernihiv',
    'Poltava',
    'Sumy',
  ],
  ['Crimea', 'Zaporizhia', 'Kherson', 'Dnipro', 'Mykolayiv', 'Odesa'],
  ["Luhans'k", "Donets'k", 'Kharkiv'],
];

export const FarmLocationsMap = () => {
  const { t } = useTranslation('FarmLocationsMap');

  return (
    <section>
      <Container>
        <div id="FarmLocationsMap" className={style.map_container}>
          <h2 className={style.map_title}>{t('titlemap')}</h2>{' '}
          <div className={style.swiperContainer}>
            <button
              type="button"
              className={`${style.prevButtonRegion} scrollsButtonsGeneral`}
            >
              <ArrowIcon className="swiperIcon" />
            </button>
            <Swiper
              className="map-slider"
              speed={2000}
              modules={[Navigation]}
              navigation={{
                prevEl: `.${style.prevButtonRegion}`,
                nextEl: `.${style.nextButtonRegion}`,
              }}
            >
              {regionsArrey.map((slide, index) => (
                <SwiperSlide key={index}>
                  <ComposableMap
                    projection="geoAzimuthalEqualArea"
                    projectionConfig={{
                      rotate: [-26.0, -49.0, 0],
                      scale: 5700,
                    }}
                    style={{ width: '100%', height: 'auto' }}
                    viewBox="130 -70 1200 800"
                  >
                    <Geographies geography={mapData}>
                      {({ geographies }) =>
                        geographies.map(geo => {
                          const name = geo.properties.name;
                          const isSpecialRegion =
                            name === "Luhans'k" ||
                            name === "Donets'k" ||
                            name === 'Crimea';
                          const regionStyles = isSpecialRegion
                            ? specialStyle
                            : regionStyle;

                          return slide.includes(name) ? (
                            <Geography
                              key={geo.rsmKey}
                              geography={geo}
                              style={regionStyles}
                            />
                          ) : null;
                        })
                      }
                    </Geographies>
                  </ComposableMap>
                </SwiperSlide>
              ))}
            </Swiper>
            <button
              type="button"
              className={`${style.nextButtonRegion} scrollsButtonsGeneral`}
            >
              <ArrowIcon className="swiperIcon" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
};
