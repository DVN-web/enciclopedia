import React from "react";
import './AZSearch.scss';
import { useTranslation } from "react-i18next";
import articles from '../ArticleDB/ArticleDB.json'
import { Helmet } from "react-helmet";
export default function AZSearch(){

    const russianAlphabet = [
        { letter: "А", transcription: "A" },
        { letter: "Б", transcription: "B" },
        { letter: "В", transcription: "V" },
        { letter: "Г", transcription: "G" },
        { letter: "Д", transcription: "D" },
        { letter: "Е", transcription: "E" },
        { letter: "Ё", transcription: "YO" },
        { letter: "Ж", transcription: "ZH" },
        { letter: "З", transcription: "Z" },
        { letter: "И", transcription: "I" },
        { letter: "Й", transcription: "Y" },
        { letter: "К", transcription: "K" },
        { letter: "Л", transcription: "L" },
        { letter: "М", transcription: "M" },
        { letter: "Н", transcription: "N" },
        { letter: "О", transcription: "O" },
        { letter: "П", transcription: "P" },
        { letter: "Р", transcription: "R" },
        { letter: "С", transcription: "S" },
        { letter: "Т", transcription: "T" },
        { letter: "У", transcription: "U" },
        { letter: "Ф", transcription: "F" },
        { letter: "Х", transcription: "KH" },
        { letter: "Ц", transcription: "TS" },
        { letter: "Ч", transcription: "CH" },
        { letter: "Ш", transcription: "SH" },
        { letter: "Щ", transcription: "SCH" },
        { letter: "Ъ", transcription: "TSIGN" },
        { letter: "Ы", transcription: "YI" },
        { letter: "Ь", transcription: "MSIGN" },
        { letter: "Э", transcription: "E" },
        { letter: "Ю", transcription: "YU" },
        { letter: "Я", transcription: "YA" }
      ];

      const romanianAlphabet = [
        { letter: "A", transcription: "A" },
        { letter: "Ă", transcription: "YI" },
        { letter: "B", transcription: "B" },
        { letter: "C", transcription: "C" },
        { letter: "D", transcription: "D" },
        { letter: "E", transcription: "E" },
        { letter: "F", transcription: "F" },
        { letter: "G", transcription: "G" },
        { letter: "H", transcription: "H" },
        { letter: "I", transcription: "I" },
        { letter: "Î", transcription: "YI" },
        { letter: "J", transcription: "J" },
        { letter: "K", transcription: "K" },
        { letter: "L", transcription: "L" },
        { letter: "M", transcription: "M" },
        { letter: "N", transcription: "N" },
        { letter: "O", transcription: "O" },
        { letter: "P", transcription: "P" },
        { letter: "Q", transcription: "Q" },
        { letter: "R", transcription: "R" },
        { letter: "S", transcription: "S" },
        { letter: "Ș", transcription: "SH" },
        { letter: "T", transcription: "T" },
        { letter: "Ț", transcription: "TS" },
        { letter: "U", transcription: "U" },
        { letter: "V", transcription: "V" },
        { letter: "W", transcription: "W" },
        { letter: "X", transcription: "X" },
        { letter: "Y", transcription: "Y" },
        { letter: "Z", transcription: "Z" }
      ];
      const englishAlphabet = [
        { letter: "A", transcription: "A" },
        { letter: "B", transcription: "B" },
        { letter: "C", transcription: "C" },
        { letter: "D", transcription: "D" },
        { letter: "E", transcription: "E" },
        { letter: "F", transcription: "F" },
        { letter: "G", transcription: "G" },
        { letter: "H", transcription: "H" },
        { letter: "I", transcription: "I" },
        { letter: "J", transcription: "J" },
        { letter: "K", transcription: "K" },
        { letter: "L", transcription: "L" },
        { letter: "M", transcription: "M" },
        { letter: "N", transcription: "N" },
        { letter: "O", transcription: "O" },
        { letter: "P", transcription: "P" },
        { letter: "Q", transcription: "Q" },
        { letter: "R", transcription: "R" },
        { letter: "S", transcription: "S" },
        { letter: "T", transcription: "T" },
        { letter: "U", transcription: "U" },
        { letter: "V", transcription: "V" },
        { letter: "W", transcription: "W" },
        { letter: "X", transcription: "X" },
        { letter: "Y", transcription: "Y" },
        { letter: "Z", transcription: "Z" }
      ];
      const gagauzAlphabet = [
        { letter: "A", transcription: "A" },
        { letter: "Ä", transcription: "YA" },
        { letter: "B", transcription: "B" },
        { letter: "C", transcription: "C" },
        { letter: "Ç", transcription: "CH" },
        { letter: "D", transcription: "D" },
        { letter: "E", transcription: "E" },
        { letter: "F", transcription: "F" },
        { letter: "G", transcription: "G" },
        { letter: "H", transcription: "H" },
        { letter: "I", transcription: "YI" },
        { letter: "İ", transcription: "I" },
        { letter: "J", transcription: "J" },
        { letter: "K", transcription: "K" },
        { letter: "L", transcription: "L" },
        { letter: "M", transcription: "M" },
        { letter: "N", transcription: "N" },
        { letter: "O", transcription: "O" },
        { letter: "Ö", transcription: "YO" },
        { letter: "P", transcription: "P" },
        { letter: "R", transcription: "R" },
        { letter: "S", transcription: "S" },
        { letter: "Ş", transcription: "SH" },
        { letter: "T", transcription: "T" },
        { letter: "U", transcription: "U" },
        { letter: "Ü", transcription: "YU" },
        { letter: "V", transcription: "V" },
        { letter: "Y", transcription: "Y" },
        { letter: "Z", transcription: "Z" }
      ];

      const{t, i18n} = useTranslation()
      let lang = i18n.language
      let alphabet = []
      let articleList = []

      switch(lang){
        case 'ru':
        alphabet = russianAlphabet
        for(let i = 0; i < articles.list.length; i++){
          articleList[i] = articles.list[i].ru 
        }
        articleList.sort((a, b) => a.localeCompare(b, 'ru-RU'));
        break;
        case 'ro':
        alphabet = romanianAlphabet
        for(let i = 0; i < articles.list.length; i++){
          articleList[i] = articles.list[i].ro
        }
        articleList.sort((a, b) => a.localeCompare(b, 'ro-RO'));
        break;
        case 'en':
        alphabet = englishAlphabet
        for(let i = 0; i < articles.list.length; i++){
          articleList[i] = articles.list[i].en 
        }
        articleList.sort((a, b) => a.localeCompare(b, 'en-US'))
        break;
        case 'gag':
        alphabet = gagauzAlphabet
        for(let i = 0; i < articles.list.length; i++){
          articleList[i] = articles.list[i].gag
        }
        articleList.sort((a, b) => a.localeCompare(b, 'tr-TR'));
        break;
        default:
          console.error(`Unsupported language: ${lang}`);
          break;
      }

      

      let articleArr =[]
      for(let i=0;i < alphabet.length; i++){
        articleArr[i] ={letter: "", arr: []}
        articleArr[i].letter = alphabet[i].letter
      }

      

      let groupedWords = articleList.reduce((acc, word) => {
        const firstLetter = word[0].toUpperCase(); 
        if (!acc[firstLetter]) {
          acc[firstLetter] = []; 
        }
        acc[firstLetter].push(word); 
        return acc;
      }, {});
      
      let sortArr = Object.entries(groupedWords)

      function containerFill(letter){
        
        for(let i = 0; i < sortArr.length; i++){
            if(letter == sortArr[i][0]){
                return sortArr[i][1]
            }
        }
        
        return [];
      }

      function capitalizeFirstLetter(arr) {
        for(let i =0; i < arr.length; i++){
          arr[i] = arr[i].charAt(0).toUpperCase() + arr[i].slice(1);
        }
        return arr
      }
    
      
     let LinkArr =[]
     
     
    return(
        <div className="AZSearch">
          <Helmet>
            <title>{t('AZSearch')}</title>
          </Helmet>
          <div className="head"><h1>{t('AZSearch')}</h1></div>
            <div className="letersList">
                {alphabet.map((obj)=>(
                    <a href={'#'+obj.transcription} className="link">{obj.letter}</a>
                ))}
            </div>
            <div className="articleLetersList">
                {alphabet.map((obj)=>(
                    <div id={obj.transcription}>
                        <div className="containreHead">
                        <h2>{obj.letter}</h2>
                        <div className="containerLine"></div>
                        </div>
                        <div className="container">
                            <span>{LinkArr = containerFill(obj.letter)}</span>
                            <div>
                            {capitalizeFirstLetter(LinkArr).map((item)=>(
                              <a href={'/'+ item}>{item}</a>
                            ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}