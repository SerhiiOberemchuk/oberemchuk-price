import heroImage1 from './HeroDesctop1.webp';
import heroImage2 from './HeroDesctop2.webp';
import heroImage3 from './HeroDesctop1.webp';

import imageTabl1 from './HeroTablet1.webp';
import imageTabl2 from './HeroTablet2.webp';
import imageTabl3 from './HeroTablet1.webp';

import imageMobile1 from './HeroMobile1.webp';
import imageMobile2 from './HeroMobile2.webp';
import imageMobile3 from './HeroMobile1.webp';

import vector from './Vector.png';
import vectorTablet from './VectorTablet.png';
import vectorMobile from './VectorMobile.png';

const banersDesctop = [heroImage1, heroImage2, heroImage3];
const banersTablet = [imageTabl1, imageTabl2, imageTabl3];
const banersMobile = [imageMobile1, imageMobile2, imageMobile3];

export const imageSources = {
  mobile: banersMobile,
  tablet: banersTablet,
  desktop: banersDesctop,
};
export const vectorSources = {
  mobile: vectorMobile,
  tablet: vectorTablet,
  desktop: vector,
};
