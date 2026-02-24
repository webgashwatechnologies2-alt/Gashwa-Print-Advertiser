import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from '../../components/scrollbar/scrollbar'
import Footer from '../../components/footer/Footer';

const CareerPage = () => {
    return (
        <Fragment>
            <Navbar />
            <PageTitle pageTitle={'Careers'} pagesub={'Careers'} />
            <section className="wpo-contact-section section-padding">
                <div className="container">
                    <div className="wpo-contact-section-wrapper">
                        <div className="wpo-contact-form-area" style={{ padding: '50px' }}>
                            <div className="section-title">
                                <h2>Join Our Team</h2>
                                <p>Help us redefine the world of printing and signage. We are always looking for passionate individuals to join Gashwa Advertiser.</p>
                            </div>

                            <div className="row">
                                <div className="col-lg-12">
                                    <h4>Why Work With Us?</h4>
                                    <p>At Gashwa Advertiser, we foster a culture of creativity, collaboration, and continuous learning. You'll work with cutting-edge technology and a team of experts dedicated to excellence.</p>
                                </div>
                            </div>

                            <h4 style={{ marginTop: '30px' }}>Current Openings</h4>
                            <div className="row">
                                <div className="col-lg-6">
                                    <div style={{ border: '1px solid #eee', padding: '20px', marginBottom: '20px' }}>
                                        <h5>Graphic Designer</h5>
                                        <p>Experience in Adobe Suite, CorelDraw, and creative conceptualization.</p>
                                        <Link to="/contact" className="theme-btn" style={{ padding: '5px 15px', height: 'auto' }}>Apply Now</Link>
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div style={{ border: '1px solid #eee', padding: '20px', marginBottom: '20px' }}>
                                        <h5>Signage Technician</h5>
                                        <p>Skills in fabrication and installation of LED, Acrylic, and Flex boards.</p>
                                        <Link to="/contact" className="theme-btn" style={{ padding: '5px 15px', height: 'auto' }}>Apply Now</Link>
                                    </div>
                                </div>
                            </div>

                            <p style={{ marginTop: '20px' }}>Don't see a role for you? Send your resume to <strong>careers@gashwa-advertiser.com</strong> and we'll keep you in mind for future openings.</p>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
            <Scrollbar />
        </Fragment>
    )
};
export default CareerPage;
