import React from "react";
import './AboutUs.scss'
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet";

export default function AboutUs(){

    const {t} = useTranslation()
   
    
    return(
        <div className="AboutUs">
            <Helmet>
                <title>{t('aboutUs')}</title>
            </Helmet>
            <div className="head"><h1>{t('aboutUs')}</h1></div>
        </div>
    )
}