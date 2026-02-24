import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import HeaderTopbar from '../HeaderTopbar/HeaderTopbar'
import MobileMenu from '../MobileMenu/MobileMenu'
import { totalPrice } from "../../utils";
import { connect } from "react-redux";
import { removeFromCart } from "../../store/actions/action";
import sIcon from '../../images/add-to-cart.svg'


const Header = (props) => {
    const [menuActive, setMenuState] = useState(false);
    const [cartActive, setcartState] = useState(false);

    const SubmitHandler = (e) => {
        e.preventDefault()
    }

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }
    const { carts } = props;
    const location = useLocation();

    return (
        <header id="header" className={props.hclass}>
            <HeaderTopbar topbarClass={props.topbarClass} />
            <div className="wpo-site-header">
                <nav className="navigation navbar navbar-expand-lg navbar-light">
                    <div className="container-fluid">
                        <div className="row align-items-center">
                            <div className="col-lg-3 col-md-3 col-2 d-lg-none dl-block">
                                <MobileMenu />
                            </div>
                            <div className="col-lg-2 col-md-6 col-5">
                                <div className="navbar-header">
                                    <Link onClick={ClickHandler} className="navbar-brand" to="/">
                                        <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#010041' }}>Gashwa Advertiser</span>
                                    </Link>
                                </div>
                            </div>
                            <div className="col-lg-8 col-md-1 col-1">
                                <div id="navbar" className="collapse navbar-collapse navigation-holder">
                                    <button className="menu-close"><i className="ti-close"></i></button>
                                    <ul className="nav navbar-nav mb-2 mb-lg-0">
                                        <li className="menu-item-has-children">
                                            <Link onClick={ClickHandler} className={location.pathname === '/' ? 'active' : ''} to="/">Home</Link>
                                        </li>
                                        <li><Link onClick={ClickHandler} className={location.pathname === '/about' ? 'active' : ''} to="/about">About</Link></li>
                                        <li className="menu-item-has-children">
                                            <Link onClick={ClickHandler} className={location.pathname.startsWith('/service') ? 'active' : ''} to="/service">Services</Link>
                                            <ul className="sub-menu mega-menu">
                                                <li>
                                                    <div className="mega-menu-content">
                                                        <div className="row">
                                                            <div className="col-lg-3 col-12">
                                                                <div className="mega-menu-item">
                                                                    <h3>Signage & Boards</h3>
                                                                    <ul>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/ACP-Acrylic-Board">ACP Acrylic Board</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Signages">Signages</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/LED-Board">LED Board</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Glow-Sign-Board">Glow Sign Board</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Neon-Board">Neon Board</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Hoarding">Hoarding</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Clip-on-Board">Clip-on Board</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Name-Plates">Name Plates</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/One-Way-Vision">One Way Vision</Link></li>
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                            <div className="col-lg-3 col-12">
                                                                <div className="mega-menu-item">
                                                                    <h3>Marketing Materials</h3>
                                                                    <ul>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Flex-Board">Flex Board</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Flex-Banner">Flex Banner</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Fabric-Banner">Fabric Banner</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Standee">Standee</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Sunboard">Sunboard</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Sunpacks">Sunpacks</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Vinyl">Vinyl</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Translite">Translite</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Canopy">Canopy</Link></li>
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                            <div className="col-lg-3 col-12">
                                                                <div className="mega-menu-item">
                                                                    <h3>Stationery</h3>
                                                                    <ul>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Pamphlets">Pamphlets</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Visiting-Card">Visiting Card</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Bill-Books">Bill Books</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Brochures">Brochures</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Invitation-Card">Invitation Card</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Menu-Card">Menu Card</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/ID-Card">ID Card</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Lanyard">Lanyard</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Certificate">Certificate</Link></li>
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                            <div className="col-lg-3 col-12">
                                                                <div className="mega-menu-item">
                                                                    <h3>Specialized Printing</h3>
                                                                    <ul>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/UV-Print">UV Print</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Mug-Print">Mug Print</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Trophy-&-Awards">Trophy & Awards</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Photoframe">Photoframe</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Digital-Printing">Digital Printing</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Thesis-Printing-&-Binding">Thesis Printing</Link></li>
                                                                        <li><Link onClick={ClickHandler} to="/service-single/Lamination">Lamination</Link></li>
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </li>
                                            </ul>
                                        </li>
                                        <li><Link onClick={ClickHandler} className={location.pathname === '/gallery' ? 'active' : ''} to="/gallery">Gallery</Link></li>
                                        <li><Link onClick={ClickHandler} className={location.pathname.startsWith('/blog') ? 'active' : ''} to="/blog">Blog</Link></li>

                                        <li><Link onClick={ClickHandler} className={location.pathname === '/contact' ? 'active' : ''} to="/contact">Contact</Link></li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-lg-2 col-md-2 col-4">
                                <div className="header-right">
                                    <div className="social-icons">
                                        <ul>
                                            <li><a href="#"><i className="ti-facebook"></i></a></li>
                                            <li><a href="#"><i className="ti-twitter-alt"></i></a></li>
                                            <li><a href="#"><i className="ti-instagram"></i></a></li>
                                            <li><a href="#"><i className="ti-linkedin"></i></a></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </nav>
            </div>
        </header>
    )
}
const mapStateToProps = (state) => {
    return {
        carts: state.cartList.cart,
    };
};


export default connect(mapStateToProps, { removeFromCart })(Header);