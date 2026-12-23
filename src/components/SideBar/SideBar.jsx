import React from "react";
import './SideBar.scss'
import { Link } from "react-router-dom";
import NewArticles from "../NewArticles/NewArticles";
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';

export default function SideBar(){
    let categories = [
        {
            id: 0,
            name: "История",
            url: "history"
        },
        {
            id: 0,
            name: "Этнография",
            url: "ethnography"
        },
        {
            id: 0,
            name: "Архитектура",
            url: "architecture"
        },
        {
            id: 0,
            name: "Фольклор",
            url: "folklore"
        },
        {
            id: 0,
            name: "Литература",
            url: "literature"
        },
        {
            id: 0,
            name: "Лингвистика",
            url: "linguistics"
        },
        {
            id: 0,
            name: "Личности и их биографии",
            url: "personalities"
        },
        {
            id: 0,
            name: "Искусство",
            url: "art"
        },
        {
            id: 0,
            name: "Ремёсла",
            url: "crafts"
        },
        {
            id: 0,
            name: "Спорт",
            url: "sport"
        },
        {
            id: 0,
            name: "География",
            url: "geography"
        },
        {
            id: 0,
            name: "Религия",
            url: "religion"
        },
        {
            id: 0,
            name: "Традиционная кухня",
            url: "traditionalCuisine"
        },
        {
            id: 0,
            name: "Сельское хозяйство",
            url: "agriculture"
        },
        {
            id: 0,
            name: "Населённые пункты Гагаузии",
            url: "gagauziaSettlements"
        },
        {
            id: 0,
            name: "Экономика",
            url: "economy"
        },
        {
            id: 0,
            name: "Политика",
            url: "politics"
        },
        {
            id: 0,
            name: "Изобразительное искусство",
            url: "fineArts"
        },
        {
            id: 0,
            name: "Музыка",
            url: "music"
        },
        {
            id: 0,
            name: "Традиционная одежда",
            url: "traditionalClothing"
        },
        {
            id: 0,
            name: "Культура",
            url: "culture"
        },
        {
            id: 0,
            name: "Технологии",
            url: "technology"
        },
        {
            id: 0,
            name: "Театр и актеры мультипликации",
            url: "theaterAndActorsAnimation"
        }
    ]
    const [open, setOpen] = React.useState(false);

    const toggleDrawer = (newOpen) => () => {
      setOpen(newOpen);
    };

    const {t} = useTranslation()
  

    const DrawerList = (
      <Box className="drawer" sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
        <h2>{t('categories')}</h2>
            <ul>
                {categories.map((obj) => (
                    <li style={{"margin": "10px 0", "padding":"5px 0", "border": "solid 1px transparent","borderBottomColor": "#000" }}>
                        <Link to={"/category/"+obj.url} style={{"width": "100%", "height": "100%"}} href={'#' + obj.url} >{t(obj.url)}</Link>
                    </li>
                ))}
            </ul>
            <ul>
            </ul>
            <NewArticles/>
      </Box>
    );

    
    for(let i = 0; i < categories.length; i++){
        categories[i].id = i
    }

    categories[3].name = t('history')

    return(
        <div className="SideBar">
            <div className="wideMonitor">
            <h2>{t('categories')}</h2>
            <ul>
                {categories.map((obj) => (
                    <li>
                        <Link to={"/category/"+obj.url} href={'#' + obj.url} >{t(obj.url)}</Link>
                    </li>
                ))}
            </ul>
            <ul>
            </ul>
            <NewArticles/>
            </div>
            <div className="slimMonitor"> 
            <Button id="drawerBut"  onClick={toggleDrawer(true)}>{t('categories')  + ' >'}</Button>
            <Drawer  open={open} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
            </div>
        </div>
    )
}