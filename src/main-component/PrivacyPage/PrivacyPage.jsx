import React, { Fragment } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from '../../components/scrollbar/scrollbar'
import Footer from '../../components/footer/Footer';

const PrivacyPage = () => {
    return (
        <Fragment>
            <Navbar />
            <PageTitle pageTitle={'Privacy Policy'} pagesub={'Privacy'} />
            <section className="wpo-contact-section section-padding">
                <div className="container">
                    <div className="wpo-contact-section-wrapper">
                        <div className="wpo-contact-form-area" style={{ padding: '50px' }}>
                            <div className="section-title">
                                <h2>Privacy Policy</h2>
                            </div>
                            <p>At Gashwa Advertiser, we respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.</p>

                            <h4>1. Information We Collect</h4>
                            <p>We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows: Identity Data, Contact Data, Technical Data, Usage Data, and Marketing and Communications Data.</p>

                            <h4>2. How We Use Your Data</h4>
                            <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data to perform the contract we are about to enter into or have entered into with you, or where it is necessary for our legitimate interests.</p>

                            <h4>3. Data Security</h4>
                            <p>We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed.</p>

                            <h4>4. Your Legal Rights</h4>
                            <p>Under certain circumstances, you have rights under data protection laws in relation to your personal data, including the right to request access, correction, erasure, restriction, transfer, or to object to processing.</p>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
            <Scrollbar />
        </Fragment>
    )
};
export default PrivacyPage;
