import React from "react";
import '../NewArticles/NewArticles.scss'
import { Link } from "react-router-dom";
import DocumentIcon from '../DocumentIcon/DocumentIcon'
import { useTranslation } from 'react-i18next';

export default function NewArticles(){
    const {t} = useTranslation()

    return(
        <div className="NewArticles">
            <h2>{t('newPublications')}</h2>
            <ul>
                <li>
                    <DocumentIcon/>
                    <Link to="/" >Название статьи</Link> 
                </li>
                <li>
                    <DocumentIcon/>
                    <Link to="/" >Название статьи</Link> 
                </li>
                <li>
                    <DocumentIcon/>
                    <Link to="/" >Название статьи</Link> 
                </li>
                <li>
                    <DocumentIcon/>
                    <Link to="/" >Название статьи</Link> 
                </li>
            </ul>
        </div>
    )
}