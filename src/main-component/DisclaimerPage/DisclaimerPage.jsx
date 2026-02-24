import React, { Fragment } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from '../../components/scrollbar/scrollbar'
import Footer from '../../components/footer/Footer';

const DisclaimerPage = () => {
    return (
        <Fragment>
            <Navbar />
            <PageTitle pageTitle={'Disclaimer'} pagesub={'Disclaimer'} />
            <section className="wpo-contact-section section-padding">
                <div className="container">
                    <div className="wpo-contact-section-wrapper">
                        <div className="wpo-contact-form-area" style={{ padding: '50px' }}>
                            <div className="section-title">
                                <h2>Disclaimer</h2>
                            </div>
                            <p>The information provided by Gashwa Advertiser on this website is for general informational purposes only. All information on the site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability or completeness of any information on the site.</p>

                            <h4>1. Professional Printing Services</h4>
                            <p>Gashwa Advertiser provides professional printing and signage solutions. Results may vary based on file quality, material selection, and specific environmental factors at the installation site.</p>

                            <h4>2. External Links Disclaimer</h4>
                            <p>The site may contain links to other websites or content belonging to or originating from third parties. Such external links are not investigated, monitored, or checked for accuracy, adequacy, reliability, availability or completeness by us.</p>

                            <h4>3. No Professional Advice</h4>
                            <p>The information on this site is not intended to be a substitute for professional advice. Always seek the advice of qualified professionals regarding specific advertising or branding needs.</p>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
            <Scrollbar />
        </Fragment>
    )
};
export default DisclaimerPage;
