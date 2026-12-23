import React, { useEffect, useState } from "react";
import '../Header/Header.scss'
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import { Link } from "react-router-dom";
import Logo from '../Logo/Logo';
import LanguageSwitch from'../LanguageSwitch/LanguageSwitch';
import { useTranslation } from 'react-i18next';

export default function Header(){
    const {t} = useTranslation()
    let [bool, setBool] = useState(false)
    const scrollDown = (pixels) => {
  window.scrollBy({
    top: 860,
    left: 0,
    behavior: "smooth"
  });
};
    return(
        <div className="Header">
           <Accordion className="nav" id="navListAc" expanded={bool}
           style={{"backgroundColor": "#1e4a83", "color": "#fff"}}>
        <AccordionSummary
          aria-controls="panel1-content"
          id="panel1-header"
          onClick={() => setBool(!bool)}>
            <div className="navBut">≡</div>
        </AccordionSummary>
        <AccordionDetails style={{"backgroundColor": "#0693e3"}}>
          <ul>
            <li><Link to="/" onClick={()=>setBool(false)}>{t('homePage')}</Link>
            <div className="gorizontLine"></div>
            </li>
            <li><Link to="/about-us" onClick={()=>setBool(false)}>{t('aboutUs')}</Link>
            <div className="gorizontLine"></div>
            </li>
            <li><Link to="/AZSearch" onClick={()=>setBool(false)}>{t('AZSearch')}</Link>
            <div className="gorizontLine"></div>
            </li>
            <li><Link to="/contacts" onClick={()=>setBool(false)}>{t('contacts')}</Link>
            <div className="gorizontLine"></div>
            </li>
          </ul>
        </AccordionDetails>
      </Accordion>
    
    <div className="headerContent">
        <div className="logoNav">
        <div className="NavListOut">
            <Link to="/"><Logo/></Link>
            <LanguageSwitch/>
        </div>
            <ul id="navList">
            <li><Link to="/" onClick={scrollDown}>{t('homePage')}</Link>
            <div className="gorizontLine"></div>
            </li>
            <li>/</li>
            <li><Link to="/about-us" onClick={scrollDown}>{t('aboutUs')}</Link>
            <div className="gorizontLine"></div>
            </li>
            <li>/</li>
            <li><Link to="/AZSearch" onClick={scrollDown}>{t('AZSearch')}</Link>
            <div className="gorizontLine"></div>
            </li>
            <li>/</li>
            <li><Link to="/contacts" onClick={scrollDown}>{t('contacts')}</Link>
            <div className="gorizontLine"></div>
            </li>
            </ul>
            
      </div>
        </div>
    </div>
    )
}