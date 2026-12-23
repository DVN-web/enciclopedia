import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import './LanguageSwitch.scss';

const LanguageSelector = () => {
  const { i18n } = useTranslation();
  const formRef = useRef(null);

  useEffect(() => {
    highlightSelectedLanguage();
  }, [i18n.language]);

  const highlightSelectedLanguage = () => {
    const labels = formRef.current.querySelectorAll('.labelRadioBut');
    labels.forEach((label) => {
      if (label.htmlFor === i18n.language) {
        label.style.color = '#1e4aaa';
      } else {
        label.style.color = 'black';
      }
    });
  };

  const changeLanguage = (event) => {
    i18n.changeLanguage(event.target.value);
    event.preventDefault(1);
  };

  return (
    <div>
      <form className="languageForm" ref={formRef} onChange={changeLanguage}>
        <input type="radio" value="ru" name="language" id="ru"/>
        <label htmlFor="ru" className="labelRadioBut">RU</label>
        <p>/</p>
        <input type="radio" value="en" name="language" id="en" />
        <label htmlFor="en" className="labelRadioBut">EN</label>
        <p>/</p>
        <input type="radio" value="ro" name="language" id="ro" />
        <label htmlFor="ro" className="labelRadioBut">RO</label>
        <p>/</p>
        <input type="radio" value="gag" name="language" id="gag" />
        <label htmlFor="gag" className="labelRadioBut">GAG</label>
      </form>
    </div>
  );
};

export default LanguageSelector;
