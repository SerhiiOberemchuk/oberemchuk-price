import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Select, { type MenuPlacement, type SingleValue } from 'react-select';
import customStyleSelect from './StyleSelectLanguage';

const options = [
  { value: 'uk', label: 'UA' },
  { value: 'en', label: 'EN' },
  { value: 'pl', label: 'PL' },
] as const;

type LanguageOption = (typeof options)[number];

type SelectLanguageProps = {
  openingDirection?: MenuPlacement;
};

export const SelectLanguage = ({ openingDirection }: SelectLanguageProps) => {
  const { i18n } = useTranslation();
  const [selectedOption, setSelectedOption] = useState(
    options.find(option => option.value === i18n.language) || options[0]
  );

  useEffect(() => {
    const handleLanguageChange = (lang: string) => {
      setSelectedOption(
        options.find(option => option.value === lang) || options[0]
      );
    };

    i18n.on('languageChanged', handleLanguageChange);
    return () => i18n.off('languageChanged', handleLanguageChange);
  }, [i18n]);

  const handleChange = (option: SingleValue<LanguageOption>) => {
    if (!option) {
      return;
    }

    setSelectedOption(option);
    i18n.changeLanguage(option.value);
  };

  const filteredOptions = options.filter(
    option => option.value !== selectedOption.value
  );

  return (
    <Select
      isSearchable={false}
      styles={customStyleSelect}
      value={selectedOption}
      onChange={handleChange}
      options={filteredOptions}
      menuPlacement={openingDirection}
      aria-label="select language"
    />
  );
};
