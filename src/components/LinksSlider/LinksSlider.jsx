import React from "react";
import './LinksSlider.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Autoplay, Navigation, Pagination, Scrollbar } from "swiper/modules";
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import { Link } from "react-router-dom";
import food from '../LinksSlider/img/food.png'
import geography from '../LinksSlider/img/geography.png'
export default function LinksSlider(){

    let arrLinks = [
        {
            url: "http://www.gbm.md/index.php?option=com_content&view=article&id=298",
            logo: "D:\НИЦ\enciklopedia\src\components\LinksSlider\img\food.png"
        },
        {
            url: "http://www.gbm.md/index.php?option=com_content&view=article&id=298",
            logo: "D:\НИЦ\enciklopedia\src\components\LinksSlider\img\food.png"
        },
        {
            url: "http://www.gbm.md/index.php?option=com_content&view=article&id=298",
            logo: "D:\НИЦ\enciklopedia\src\components\LinksSlider\img\food.png"
        }
        
    ]

    function backgroundImg(num){
        return {
            backgroundImage: `url(${arrLinks[num].logo})`,
        };
    }

    let windowWidth = window.innerWidth
    let count = 1
    if(windowWidth < 1000){
        count = 1
    }
  
    return (
        <div className="LinksSlider">
            <Swiper
                spaceBetween={5}
                slidesPerView={count}
                autoplay={{ delay: 3000}}
                speed={1000}
                modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
                navigation
                loop={true}
            >
                {/* {arrLinks.map((obj, index) => ( */}
                    <SwiperSlide >
                        {/* <Link to={obj.url}>
                            
                            <img src={img} alt="" />
                            
                        </Link> */}
                        <img src={food} alt="" />
                        
                    </SwiperSlide>
                    <SwiperSlide>
                         <img src={geography} alt="" />
                    </SwiperSlide>
                {/* ))} */}
            </Swiper>
        </div>
    );
}
 