import React, { Fragment, useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import PageTitle from '../../components/pagetitle/PageTitle';
import Scrollbar from '../../components/scrollbar/scrollbar';
import Footer from '../../components/footer/Footer';
import Services from '../../api/Services';
import { Link } from 'react-router-dom';

const ClickHandler = () => {
    window.scrollTo(10, 0);
}

const PortfolioPage = () => {
    const [filter, setFilter] = useState('all');

    const categories = [
        { id: 'all', name: 'All Services' },
        { id: 'signage', name: 'Signage & Boards', range: [0, 9] },
        { id: 'marketing', name: 'Marketing Materials', range: [9, 18] },
        { id: 'stationery', name: 'Stationery', range: [18, 27] },
        { id: 'specialized', name: 'Specialized Printing', range: [27, 34] }
    ];

    const getFilteredServices = () => {
        if (filter === 'all') return Services;
        const category = categories.find(cat => cat.id === filter);
        if (category && category.range) {
            return Services.slice(category.range[0], category.range[1]);
        }
        return Services;
    };

    return (
        <Fragment>
            <Navbar />
            <PageTitle pageTitle={'Our Gallery'} pagesub={'Gallery'} />
            {/* Filter Section */}
            <section style={{ padding: '40px 0', background: '#fff' }}>
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-10">
                            <div style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '15px',
                                justifyContent: 'center',
                                marginBottom: '20px'
                            }}>
                                {categories.map((category) => (
                                    <button
                                        key={category.id}
                                        onClick={() => setFilter(category.id)}
                                        style={{
                                            padding: '12px 30px',
                                            border: filter === category.id ? '2px solid #db9e30' : '2px solid #e0e0e0',
                                            background: filter === category.id ? '#db9e30' : '#fff',
                                            color: filter === category.id ? '#fff' : '#333',
                                            borderRadius: '50px',
                                            cursor: 'pointer',
                                            fontSize: '15px',
                                            fontWeight: '600',
                                            transition: 'all 0.3s ease',
                                            boxShadow: filter === category.id ? '0 4px 15px rgba(#db9e30, 0.3)' : 'none'
                                        }}
                                        onMouseEnter={(e) => {
                                            if (filter !== category.id) {
                                                e.target.style.borderColor = '#db9e30';
                                                e.target.style.color = '#db9e30';
                                            }
                                        }}
                                        onMouseLeave={(e) => {
                                            if (filter !== category.id) {
                                                e.target.style.borderColor = '#e0e0e0';
                                                e.target.style.color = '#333';
                                            }
                                        }}
                                    >
                                        {category.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section style={{ padding: '60px 0 80px', background: '#f8f9fa' }}>
                <div className="container">
                    <div className="row" style={{ rowGap: '30px' }}>
                        {getFilteredServices().map((service, index) => (
                            <div className="col-xl-4 col-lg-6 col-md-6 col-12" key={index}>
                                <div style={{
                                    background: '#fff',
                                    borderRadius: '20px',
                                    overflow: 'hidden',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    position: 'relative'
                                }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-10px)';
                                        e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.08)';
                                    }}
                                >
                                    {/* Service Number Badge */}
                                    <div style={{
                                        position: 'absolute',
                                        top: '20px',
                                        right: '20px',
                                        background: 'linear-gradient(135deg, #db9e30 0%, #f7931e 100%)',
                                        color: '#fff',
                                        width: '50px',
                                        height: '50px',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontWeight: '700',
                                        fontSize: '18px',
                                        zIndex: 2,
                                        boxShadow: '0 4px 15px rgba(#db9e30, 0.4)'
                                    }}>
                                        {service.Id}
                                    </div>

                                    {/* Image */}
                                    <div style={{
                                        position: 'relative',
                                        overflow: 'hidden',
                                        height: '250px'
                                    }}>
                                        <img
                                            src={service.sImg}
                                            alt={service.title}
                                            style={{
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover',
                                                transition: 'transform 0.4s ease'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.target.style.transform = 'scale(1.1)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.target.style.transform = 'scale(1)';
                                            }}
                                        />
                                        <div style={{
                                            position: 'absolute',
                                            bottom: 0,
                                            left: 0,
                                            right: 0,
                                            height: '100px',
                                            background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)'
                                        }}></div>
                                    </div>

                                    {/* Content */}
                                    <div style={{ padding: '30px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                        <h3 style={{
                                            fontSize: '22px',
                                            fontWeight: '700',
                                            color: '#010041',
                                            marginBottom: '15px',
                                            lineHeight: '1.3'
                                        }}>
                                            {service.title}
                                        </h3>
                                        <p style={{
                                            fontSize: '15px',
                                            color: '#666',
                                            lineHeight: '1.7',
                                            marginBottom: '20px',
                                            flex: 1
                                        }}>
                                            {service.description}
                                        </p>
                                        <Link
                                            onClick={ClickHandler}
                                            to={`/service-single/${service.slug}`}
                                            style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                color: '#db9e30',
                                                fontWeight: '600',
                                                fontSize: '15px',
                                                textDecoration: 'none',
                                                transition: 'all 0.3s ease'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.target.style.gap = '12px';
                                                e.target.style.color = '#f7931e';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.target.style.gap = '8px';
                                                e.target.style.color = '#db9e30';
                                            }}
                                        >
                                            View Details
                                            <span style={{ fontSize: '18px' }}>→</span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
            <Scrollbar />
        </Fragment>
    );
};

export default PortfolioPage;
