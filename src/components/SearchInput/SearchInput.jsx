import React, { useState } from "react";
import './SearchInput.scss';
import TextField from '@mui/material/TextField';
import articles from '../ArticleDB/ArticleDB.json';
import { useTranslation } from "react-i18next";

export default function SearchInput() {
  const { t, i18n } = useTranslation();
  const [searchList, setSearchList] = useState([]);
  const [open, setOpen] = useState(false);

  let lang = i18n.language;
  let articleList = [];

  switch (lang) {
    case 'ru':
      articleList = articles.list.map(article => article.ru);
      articleList.sort((a, b) => a.localeCompare(b, 'ru-RU'));
      break;
    case 'ro':
      articleList = articles.list.map(article => article.ro);
      articleList.sort((a, b) => a.localeCompare(b, 'ro-RO'));
      break;
    case 'en':
      articleList = articles.list.map(article => article.en);
      articleList.sort((a, b) => a.localeCompare(b, 'en-US'));
      break;
    case 'gag':
      articleList = articles.list.map(article => article.gag);
      articleList.sort((a, b) => a.localeCompare(b, 'tr-TR'));
      break;
    default:
      console.error(`Unsupported language: ${lang}`);
      break;
  }

  function Search(e) {
    setOpen(true)
    let filteredList = articleList.filter(el => el.includes(e.target.value.toLowerCase()));

    if (filteredList.length === 0 || e.target.value === '') {
      setSearchList([t('nothingFound')]);
    } else {
      setSearchList(capitalizeFirstLetter(filteredList));
    }
    
  }

  function capitalizeFirstLetter(arr) {
    for(let i =0; i < arr.length; i++){
      arr[i] = arr[i].charAt(0).toUpperCase() + arr[i].slice(1);
    }
    return arr
  }

  function fun(bool){
    if(bool == 1){
    }else{
      setOpen(false)
    }
  }

  
  return (
    <div className="SearchInput">
      
      <div className="SearchInputIn">
        <TextField 
          id="outlined-basic" 
          label={t('search')} 
          variant="outlined" 
          onChange={(e)=>Search(e)} 
          className="search"
          onBlur={()=>fun(0)}
          onFocus={()=>fun(1)}
        />
        <div className={`spisok ${open ? 'open' : ''}`}>
          {searchList.map((item, index) => (
            <ul key={index}>
              <li>
                <a href={item}>{item}</a>
              </li>
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
