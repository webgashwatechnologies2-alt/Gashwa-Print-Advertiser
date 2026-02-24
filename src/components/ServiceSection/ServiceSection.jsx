import React from "react";
import { Link } from 'react-router-dom'
import Services from "../../api/Services";


const ClickHandler = () => {
    window.scrollTo(10, 0);
}

const ServiceSection = (props) => {
    return (
        <section className="service-section section-padding">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-7 col-12">
                        <div className="section-title">
                            <h2>Our Services</h2>
                            <h3>Our Professional Printing Solutions</h3>
                        </div>
                    </div>
                </div>
                <div className="service-wrap">
                    <div className="row">
                        {Services.slice(0, props.slice ? props.slice : Services.length).map((service, sitem) => (
                            <div className="col-xl-4 col-lg-6 col-md-6 col-12" key={sitem}>
                                <div className="service-card">
                                    <div className="top-number">
                                        <span>{service.Id}</span>
                                    </div>
                                    <div className="image" style={{ marginBottom: '20px', borderRadius: '15px', overflow: 'hidden' }}>
                                        <img src={service.sImg} alt="" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                                    </div>
                                    <div className="icon">
                                        <img src={service.icon} alt="service" />
                                    </div>
                                    <div className="text">
                                        <h2>{service.title}</h2>
                                        <p>{service.description}</p>
                                        <Link onClick={ClickHandler} to={`/service-single/${service.slug}`}>Read More...</Link>
                                    </div>
                                </div>
                            </div>
                        ))
                        }

                    </div>
                </div>
            </div>
        </section>
    );
}

export default ServiceSection;