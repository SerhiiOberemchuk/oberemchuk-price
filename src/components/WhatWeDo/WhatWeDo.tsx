import { useCallback, useEffect, useState } from 'react';

import styles from './WhatWeDo.module.scss';

import images from '../WhatWeDo/ImagesWhatWeDo';
import imagesPartTwo from '../WhatWeDo/ImagesWhatWeDo2';
import farms from '../../assets/WhatWeDo/farms.png';
import lands from '../../assets/WhatWeDo/lands.png';
import workers from '../../assets/WhatWeDo/workers.png';

import { useTranslation } from 'react-i18next';
import Modal from '../WhatWeDo/WWDModal';

export const WhatWeDo = () => {
  const { t } = useTranslation('WhatWeDo');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };
  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [closeModal, isModalOpen]);

  useEffect(() => {
    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };

    if (isModalOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [closeModal, isModalOpen]);

  return (
    <section className={styles.whatWeDoSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.mainTitle}>{t('WhatWeDo')}</h2>
          <p className={styles.sectionTitle}>{t('BoldText')}</p>
          <p className={styles.sectionText}>{t('Text')}</p>
          <button className={styles.readButton} onClick={toggleModal}>
            {t('Button')}
          </button>

          <div className={styles.statsContainer}>
            <div className={styles.stat}>
              <img className={styles.statsImg} src={farms} alt="farms" />
              <span className={styles.statValue}>53</span>
              <span className={styles.statLabel}>{t('Farms')}</span>
            </div>
            <div className={styles.stat}>
              <img className={styles.statsImg} src={lands} alt="farms" />
              <span className={styles.statValue}>221</span>
              <span className={styles.statLabel}>{t('Lands')}</span>
            </div>
            <div className={styles.stat}>
              <img className={styles.statsImg} src={workers} alt="farms" />
              <span className={styles.statValue}>3770</span>
              <span className={styles.statLabel}>{t('Workers')}</span>
            </div>
          </div>
        </div>
        <div className={styles.sectionImages}>
          <div className={styles.imagesContainer}>
            {images.map((image, index) => (
              <div className={styles.image} key={index}>
                <img
                  className={styles.imageItem}
                  src={image.src || `https://placehold.co/100`}
                  alt={image.alt}
                />
              </div>
            ))}
          </div>
          <div className={styles.imagesContainerTwo}>
            {imagesPartTwo.map((image, index) => (
              <div className={styles.image} key={index}>
                <img
                  className={styles.imageItem}
                  src={image.src || `https://placehold.co/100`}
                  alt={image.alt}
                  width={117}
                  height={117}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={toggleModal}>
        <div className={styles.modalContent}>
          <h2 className={styles.mainTitle}>{t('WhatWeDo')}</h2>
          <p className={styles.sectionTitle}>{t('BoldText')}</p>
          <p className={styles.modalSectionText}>{t('ModalText')}</p>
          <p className={styles.organicName}>{t('ProjectName')}</p>
        </div>
        <div className={styles.modalSectionImages}>
          <div className={styles.modalImages}>
            {images.map((image, index) => (
              <div className={styles.image} key={index}>
                <img
                  className={styles.imageItem}
                  src={image.src || `https://placehold.co/100`}
                  alt={image.alt}
                />
              </div>
            ))}
          </div>
          <div className={styles.modalImages}>
            {imagesPartTwo.map((image, index) => (
              <div className={styles.image} key={index}>
                <img
                  className={styles.imageItem}
                  src={image.src || `https://placehold.co/100`}
                  alt={image.alt}
                  width={117}
                  height={117}
                />
              </div>
            ))}
          </div>
        </div>
      </Modal>
    </section>
  );
};
