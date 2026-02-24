import React from 'react'
import { Link } from 'react-router-dom'
import abImg from '../../images/translitesecond.jpeg'
import abImg2 from '../../images/service-single/acp-acrylic-led-board.jpg'
import icon from '../../images/phone-call.svg'


const About = (props) => {

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <section className="about-section">
            <div className="container">
                <div className="wrap">
                    <div className="left-img">
                        <div className="about-1">
                            <img src={abImg} alt="" />
                        </div>
                        <div className="about-2">
                            <img src={abImg2} alt="" />
                        </div>
                    </div>
                    <div className="row abtrow">
                        <div className="col-lg-6 offset-lg-6">
                            <div className="content">
                                <div className="section-title">
                                    <h2>About Us</h2>
                                    <h3>Welcome to Gashwa Print Advertiser</h3>
                                    <p>Gashwa Print Advertiser is your trusted partner for high-quality printing and advertising solutions. From custom signage and LED boards to corporate stationery and specialized digital printing, we bring your vision to life with precision, creativity, and speed. Our goal is to help your brand stand out in a competitive market.</p>
                                </div>
                                <div className="about-bottom">
                                    <Link onClick={ClickHandler} to={'/about'} className="theme-btn">Discover More</Link>
                                    <div className="call">
                                        <div className="icon">
                                            <img src={icon} alt="" />
                                        </div>
                                        <div className="text">
                                            <span>Call Us:</span>
                                            <a href="tel:+919857356556">
                                                +91 98573-56556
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

export default About;