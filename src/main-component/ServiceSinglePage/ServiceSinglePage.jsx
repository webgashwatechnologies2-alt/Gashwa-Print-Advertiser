import React, { Fragment } from 'react';
import Navbar from '../../components/Navbar/Navbar'
import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from '../../components/scrollbar/scrollbar'
import { useParams } from 'react-router-dom'
import Services from '../../api/Services';
import ServiceSidebar from './sidebar'
import Contact from './contact';
import { Link } from 'react-router-dom'
import Footer from '../../components/footer/Footer';

const ServiceSinglePage = (props) => {
    const { slug } = useParams()

    const serviceDetails = Services.find(item => item.slug === slug)

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    if (!serviceDetails) {
        return (
            <Fragment>
                <Navbar />
                <PageTitle pageTitle={'Service Not Found'} pagesub={'Service'} />
                <section className="wpo-service-single-section section-padding">
                    <div className="container">
                        <div className="row">
                            <div className="col-12 text-center">
                                <h2>Service Not Found</h2>
                            </div>
                        </div>
                    </div>
                </section>
                <Footer ftClass={'s2'} />
                <Scrollbar />
            </Fragment>
        )
    }

    return (
        <Fragment>
            <Navbar />
            <PageTitle pageTitle={serviceDetails.title} pagesub={'Service'} heroImg={serviceDetails.heroImg} />
            <section className="wpo-service-single-section section-padding">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 col-md-12">
                            <div className="wpo-service-single-wrap">
                                <div className="wpo-service-single-content">
                                    <img src={serviceDetails.sSImg} alt="eimg" />
                                    <div className="wpo-service-single-content-des">
                                        <h2>{serviceDetails.title}</h2>
                                        <div dangerouslySetInnerHTML={{ __html: serviceDetails.longDescription }}></div>
                                        <div className="wpo-service-single-sub-img">
                                            <ul>
                                                {serviceDetails.subImages && serviceDetails.subImages.map((img, index) => (
                                                    <li key={index}><img src={img} alt="eimg" /></li>
                                                ))}
                                            </ul>

                                        </div>
                                    </div>
                                </div>
                                <div className="wpo-solutions-section">
                                    <h2>Our Solutions</h2>
                                    <div className="row">
                                        {Services.filter(s => s.slug !== slug).slice(0, 3).map((service, srv) => (
                                            <div className="col-lg-4 col-md-6 col-12" key={srv}>
                                                <div className="wpo-solutions-item">
                                                    <div className="wpo-solutions-icon">
                                                        <div className="icon">
                                                            <img src={service.icon} alt="eimg" />
                                                        </div>
                                                    </div>
                                                    <div className="wpo-solutions-text">
                                                        <h2><Link onClick={ClickHandler} to={`/service-single/${service.slug}`}>{service.title}</Link></h2>
                                                        <p>{service.description}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="wpo-service-single-item">
                                    <div className="wpo-service-contact-area">
                                        <div className="wpo-contact-title">
                                            <h2>Have project in mind? Let's discuss</h2>
                                            <p>Get in touch with us to see how we can help you with your project</p>
                                        </div>
                                        <div className="wpo-contact-form-area">
                                            <Contact />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <ServiceSidebar />
                    </div>
                </div>
            </section>
            <Footer ftClass={'s2'} />
            <Scrollbar />
        </Fragment>
    )
};
export default ServiceSinglePage;
