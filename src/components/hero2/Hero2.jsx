import React from "react";
import { Navigation, A11y } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Link } from 'react-router-dom'
import hero1 from '../../images/slider/pgsecond.jpg'
import hero2 from '../../images/slider/slider1.jpg'


const Hero = () => {
    return (

        <section className="hero-slider hero-style-1">
            <Swiper
                modules={[Navigation, A11y]}
                spaceBetween={0}
                slidesPerView={1}
                loop={true}
                speed={1800}
                parallax={true}
                navigation
            >
                <SwiperSlide>
                    <div className="slide-inner slide-bg-image" style={{ backgroundImage: `url(${hero1})` }}>
                        <div className="container-fluid">
                            <div className="slide-content">
                                <div className="slide-title">
                                    <h2>Quality Printing &
                                        Effective Advertising</h2>
                                </div>
                                <div className="slide-text">
                                    <p>Your vision, our precision. We provide top-notch printing and signage solutions to elevate your brand presence.</p>
                                </div>
                                <div className="clearfix"></div>
                                <div className="slide-btns">
                                    <Link to="/about" className="theme-btn">Discover More<span></span></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="slide-inner slide-bg-image" style={{ backgroundImage: `url(${hero2})` }}>
                        <div className="container-fluid">
                            <div className="slide-content">
                                <div className="slide-title">
                                    <h2>Innovative Signage
                                        for Your Business</h2>
                                </div>
                                <div className="slide-text">
                                    <p>From ACP boards to LED signs, we create impactful visual identities that make your business stand out from the crowd.</p>
                                </div>
                                <div className="clearfix"></div>
                                <div className="slide-btns">
                                    <Link to="/about" className="theme-btn">Discover More<span></span></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                ...
            </Swiper>
        </section>
    )
}

export default Hero;