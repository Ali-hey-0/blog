import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
export function useDirection() {
  const { i18n } = useTranslation();
  useEffect(() => {
    const isRtl = i18n.language === 'fa';
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);
}