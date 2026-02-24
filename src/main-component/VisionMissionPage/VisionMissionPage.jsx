import React, { Fragment } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from '../../components/scrollbar/scrollbar'
import Footer from '../../components/footer/Footer';

const VisionMissionPage = () => {
    return (
        <Fragment>
            <Navbar />
            <PageTitle pageTitle={'Vision & Mission'} pagesub={'Vision & Mission'} />
            <section className="wpo-contact-section section-padding">
                <div className="container">
                    <div className="wpo-contact-section-wrapper">
                        <div className="wpo-contact-form-area" style={{ padding: '50px' }}>
                            <div className="section-title">
                                <h2>Our Vision & Mission</h2>
                            </div>

                            <div className="row">
                                <div className="col-lg-6">
                                    <h4>Our Vision</h4>
                                    <p>To be the most trusted and innovative provider of printing and signage solutions in the region, empowering businesses with impactful visual identities that drive success and growth.</p>
                                </div>
                                <div className="col-lg-6">
                                    <h4>Our Mission</h4>
                                    <p>To deliver exceptional quality, creative excellence, and reliable service at competitive prices. We strive to exceed customer expectations through continuous technological advancement and dedicated craftsmanship.</p>
                                </div>
                            </div>

                            <h4 style={{ marginTop: '30px' }}>Core Values</h4>
                            <ul>
                                <li><strong>Quality:</strong> Precision in every print and signage we produce.</li>
                                <li><strong>Integrity:</strong> Honest and transparent business practices.</li>
                                <li><strong>Innovation:</strong> Staying ahead with the latest printing technologies.</li>
                                <li><strong>Customer First:</strong> Your vision is our top priority.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
            <Scrollbar />
        </Fragment>
    )
};
export default VisionMissionPage;
