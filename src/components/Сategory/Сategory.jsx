import React from "react";
import './Сategory.scss'
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet";

export default function Сategory(){
    let {url} = useParams()

    let categories = {
        history: { id: 0, url: "history" },
        ethnography: { id: 1, url: "ethnography" },
        architecture: { id: 2, url: "architecture" },
        folklore: { id: 3, url: "folklore" },
        literature: { id: 4, url: "literature" },
        linguistics: { id: 5, url: "linguistics" },
        personalities: { id: 6, url: "personalities" },
        art: { id: 7, url: "art" },
        crafts: { id: 8, url: "crafts" },
        sport: { id: 9, url: "sport" },
        geography: { id: 10,  url: "geography" },
        religion: { id: 11, url: "religion" },
        traditionalCuisine: { id: 12, url: "traditionalCuisine" },
        agriculture: { id: 13, url: "agriculture" },
        gagauziaSettlements: { id: 14, url: "gagauziaSettlements" },
        economy: { id: 15, url: "economy" },
        politics: { id: 16, url: "politics" },
        fineArts: { id: 17, url: "fineArts" },
        music: { id: 18, url: "music" },
        traditionalClothing: { id: 19, url: "traditionalClothing" },
        culture: { id: 20, url: "culture" },
        technology:{ id: 21, url: "technology" },
        estrada: { id: 22, url: "estrada" },
        theaterAndActorsAnimation: { id: 23, url: "theaterAndActorsAnimation" }
    }[url];
    const {t} = useTranslation()
    
    return(
        <div className="Сategory" id="category">
            <Helmet>
                <title>{t(categories.url)}</title>
            </Helmet>
            <div className="head"><h1 id={'#' + categories.url}>{t(categories.url)}</h1></div>
        </div>
    )
}