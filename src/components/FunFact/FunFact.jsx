import React from 'react'
import CountUp from 'react-countup';
import { Link } from 'react-router-dom'

const FunFact = (props) => {

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }
    return (
        <section className={`funfact-section section-padding ${props.fnClass}`}>
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 col-md-10 col-12">
                        <div className="funfact-content">
                            <div className="top-content">
                                <h2 className="title">Why Choose Us?</h2>
                                <h3 className="sudtitle">Expertise You Can Trust</h3>
                                <p className="text">We take pride in our commitment to quality and customer satisfaction. With state-of-the-art equipment and a dedicated team, we deliver excellence in every print.</p>
                            </div>
                            <div className="funfact">
                                <div className="item">
                                    <h2><span><CountUp end={15} enableScrollSpy /></span>+</h2>
                                    <h4>Years Experience</h4>
                                </div>
                                <div className="item">
                                    <h2><span><CountUp end={500} enableScrollSpy /></span>+</h2>
                                    <h4>Satisfied Clients</h4>
                                </div>
                                <div className="item">
                                    <h2><span><CountUp end={1200} enableScrollSpy /></span>+</h2>
                                    <h4>Projects Done</h4>
                                </div>
                                <div className="item">
                                    <h2>
                                        <span><CountUp end={25} enableScrollSpy /></span>+
                                    </h2>
                                    <h4>Experts Team</h4>
                                </div>
                            </div>
                            <Link onClick={ClickHandler} to="/contact" className="theme-btn">Get a Quote</Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default FunFact;