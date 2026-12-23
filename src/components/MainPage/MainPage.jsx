import React from "react";
import './MainPage.scss'
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet";


export default function MainPage(){

    let {t} = useTranslation()

    return(
        <div className="MainPage">
            <Helmet>
                <link rel="stylesheet" href="https://cdn.icon-icons.com/icons2/1808/PNG/512/book-open_115193.png" />
                <title>{t('homePage')}</title>
            </Helmet>
            <img src="D:\НИЦ\enciklopedia\src\components\LinksSlider\img\food.png" alt="" />
            <div className="head">
                <h1>{t('homePage')}</h1>
            </div>
        </div>
    )
}