import { useLocation } from 'react-router-dom';
import { Globe } from 'lucide-react';
import { isLanguage, language, setLanguage, tr } from '../i18n';

export default function LanguageSwitcher() {
  const { pathname } = useLocation();
  return (
    <div className={`solar-language-switcher ${pathname === '/' ? 'on-home' : 'on-project'}`}>
      <Globe size={15} aria-hidden="true" />
      <select aria-label={tr('Язык интерфейса')} title={tr('Язык интерфейса')} value={language}
        onChange={event => { if (isLanguage(event.target.value)) setLanguage(event.target.value); }}>
        <option value="en" lang="en">EN · English</option>
        <option value="ru" lang="ru">RU · Русский</option>
        <option value="kk" lang="kk">KZ · Қазақша</option>
      </select>
    </div>
  );
}
