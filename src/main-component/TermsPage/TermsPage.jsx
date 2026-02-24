import React, { Fragment } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from '../../components/scrollbar/scrollbar'
import Footer from '../../components/footer/Footer';

const TermsPage = () => {
    return (
        <Fragment>
            <Navbar />
            <PageTitle pageTitle={'Terms & Conditions'} pagesub={'Terms'} />
            <section className="wpo-contact-section section-padding">
                <div className="container">
                    <div className="wpo-contact-section-wrapper">
                        <div className="wpo-contact-form-area" style={{ padding: '50px' }}>
                            <div className="section-title">
                                <h2>Terms & Conditions</h2>
                            </div>
                            <p>Welcome to Gashwa Advertiser. These terms and conditions outline the rules and regulations for the use of Gashwa Advertiser's Website.</p>

                            <h4>1. Terms of Use</h4>
                            <p>By accessing this website we assume you accept these terms and conditions. Do not continue to use Gashwa Advertiser if you do not agree to take all of the terms and conditions stated on this page.</p>

                            <h4>2. Printing Accuracy</h4>
                            <p>While we strive for 100% accuracy in printing colors and dimensions, slight variations may occur due to screen calibration and material properties. Customers are responsible for reviewing proofs carefully before final production.</p>

                            <h4>3. Intellectual Property</h4>
                            <p>Unless otherwise stated, Gashwa Advertiser and/or its licensors own the intellectual property rights for all material on Gashwa Advertiser. All intellectual property rights are reserved.</p>

                            <h4>4. Limitation of Liability</h4>
                            <p>In no event shall Gashwa Advertiser, nor any of its officers, directors and employees, be held liable for anything arising out of or in any way connected with your use of this website.</p>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
            <Scrollbar />
        </Fragment>
    )
};
export default TermsPage;
