import React from 'react'
import { Link } from 'react-router-dom'
import abImg from '../../images/translitesecond.jpeg'
import icon from '../../images/phone-call.svg'


const About2 = (props) => {

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <section className="about-section-s2">
            <div className="container">
                <div className="wrap">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-12">
                            <div className="image">
                                <img src={abImg} alt="about" />
                            </div>
                        </div>
                        <div className="col-lg-6 col-12">
                            <div className="content">
                                <div className="section-title">
                                    <h2>About Us</h2>
                                    <h3>Welcome to Gashwa Advertiser</h3>
                                    <p>Gashwa Advertiser is a leading provider of comprehensive printing, signage, and marketing solutions in Shimla and beyond. With years of expertise and state-of-the-art technology, we specialize in everything from ACP acrylic boards and LED signs to corporate stationery and specialized UV printing. Our mission is to provide high-quality, impactful, and affordable advertising solutions that help your business grow and shine.</p>
                                </div>
                                <div className="about-bottom">
                                    <Link onClick={ClickHandler} to={'/about'} className="theme-btn">Discover More</Link>

                                    <div className="call">
                                        <div className="icon">
                                            <img src={icon} alt="" />
                                        </div>
                                        <div className="text">
                                            <span>Call Us:</span>
                                            <a href="tel:1112222">
                                                +91 98573 56556
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About2;