import React from 'react';
import { useTranslation } from 'react-i18next';
import { Dropdown } from 'primereact/dropdown';
import { Languages } from 'lucide-react';

const LanguageSelector: React.FC = () => {
  const { i18n } = useTranslation();

  const languages = [
    { name: 'English', code: 'en' },
    { name: 'हिंदी', code: 'hi' },
  ];

  const onLanguageChange = (e: { value: string }) => {
    i18n.changeLanguage(e.value);
  };

  return (
    <div className="flex align-items-center gap-2">
      <Languages size={18} className="text-gray-500" />
      <Dropdown
        value={i18n.language.split('-')[0]}
        options={languages}
        onChange={onLanguageChange}
        optionLabel="name"
        optionValue="code"
        placeholder="Language"
        className="w-32 h-10 flex align-items-center"
      />
    </div>
  );
};

export default LanguageSelector;
