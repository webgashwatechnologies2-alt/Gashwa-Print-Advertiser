import React, { Fragment, useState } from 'react';
import List from "@mui/material/List";
import ListItem from "@mui/material/List";
import Collapse from "@mui/material/Collapse";
import { NavLink } from "react-router-dom";
import './style.css';

const menus = [
    {
        id: 1,
        title: 'Home',
        link: '/',
    },
    {
        id: 7,
        title: 'Services',
        link: '/service',
        submenu: [
            { id: 71, title: 'ACP Acrylic Board', link: '/service-single/ACP-Acrylic-Board' },
            { id: 72, title: 'Signages', link: '/service-single/Signages' },
            { id: 73, title: 'LED Board', link: '/service-single/LED-Board' },
            { id: 74, title: 'Glow Sign Board', link: '/service-single/Glow-Sign-Board' },
            { id: 75, title: 'Neon Board', link: '/service-single/Neon-Board' },
            { id: 76, title: 'Hoarding', link: '/service-single/Hoarding' },
            { id: 77, title: 'Clip-on Board', link: '/service-single/Clip-on-Board' },
            { id: 78, title: 'Name Plates', link: '/service-single/Name-Plates' },
            { id: 79, title: 'One Way Vision', link: '/service-single/One-Way-Vision' },
            { id: 80, title: 'Flex Board', link: '/service-single/Flex-Board' },
            { id: 81, title: 'Flex Banner', link: '/service-single/Flex-Banner' },
            { id: 82, title: 'Fabric Banner', link: '/service-single/Fabric-Banner' },
            { id: 83, title: 'Standee', link: '/service-single/Standee' },
            { id: 84, title: 'Sunboard', link: '/service-single/Sunboard' },
            { id: 85, title: 'Sunpacks', link: '/service-single/Sunpacks' },
            { id: 86, title: 'Vinyl', link: '/service-single/Vinyl' },
            { id: 87, title: 'Translite', link: '/service-single/Translite' },
            { id: 88, title: 'Canopy', link: '/service-single/Canopy' },
            { id: 89, title: 'Pamphlets', link: '/service-single/Pamphlets' },
            { id: 90, title: 'Visiting Card', link: '/service-single/Visiting-Card' },
            { id: 91, title: 'Bill Books', link: '/service-single/Bill-Books' },
            { id: 92, title: 'Brochures', link: '/service-single/Brochures' },
            { id: 93, title: 'Invitation Card', link: '/service-single/Invitation-Card' },
            { id: 94, title: 'Menu Card', link: '/service-single/Menu-Card' },
            { id: 95, title: 'ID Card', link: '/service-single/ID-Card' },
            { id: 96, title: 'Lanyard', link: '/service-single/Lanyard' },
            { id: 97, title: 'Certificate', link: '/service-single/Certificate' },
            { id: 98, title: 'UV Print', link: '/service-single/UV-Print' },
            { id: 99, title: 'Mug Print', link: '/service-single/Mug-Print' },
            { id: 100, title: 'Trophy & Awards', link: '/service-single/Trophy-&-Awards' },
            { id: 101, title: 'Photoframe', link: '/service-single/Photoframe' },
            { id: 102, title: 'Digital Printing', link: '/service-single/Digital-Printing' },
            { id: 103, title: 'Thesis Printing', link: '/service-single/Thesis-Printing-&-Binding' },
            { id: 104, title: 'Lamination', link: '/service-single/Lamination' }
        ]
    },
    {
        id: 8,
        title: 'Shop',
        link: '/shop',
    },
    {
        id: 5,
        title: 'Blog',
        link: '/blog',
    },
    {
        id: 3,
        title: 'About',
        link: '/about',
    },
    {
        id: 88,
        title: 'Contact',
        link: '/contact',
    }
]


const MobileMenu = () => {

    const [openId, setOpenId] = useState(0);
    const [menuActive, setMenuState] = useState(false);

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <div>
            <div className={`mobileMenu ${menuActive ? "show" : ""}`}>
                <div className="menu-close">
                    <div className="clox" onClick={() => setMenuState(!menuActive)}><i className="ti-close"></i></div>
                </div>

                <ul className="responsivemenu">
                    {menus.map((item, mn) => {
                        return (
                            <ListItem className={item.id === openId ? 'active' : null} key={mn}>
                                {item.submenu ?
                                    <Fragment>
                                        <p onClick={() => setOpenId(item.id === openId ? 0 : item.id)}>{item.title}
                                            <i className={item.id === openId ? 'fa fa-angle-up' : 'fa fa-angle-down'}></i>
                                        </p>
                                        <Collapse in={item.id === openId} timeout="auto" unmountOnExit>
                                            <List className="subMenu">
                                                <Fragment>
                                                    {item.submenu.map((submenu, i) => {
                                                        return (
                                                            <ListItem key={i}>
                                                                <NavLink onClick={ClickHandler} className="active"
                                                                    to={submenu.link}>{submenu.title}</NavLink>
                                                            </ListItem>
                                                        )
                                                    })}
                                                </Fragment>
                                            </List>
                                        </Collapse>
                                    </Fragment>
                                    : <NavLink className="active" onClick={ClickHandler}
                                        to={item.link}>{item.title}</NavLink>
                                }
                            </ListItem>
                        )
                    })}
                </ul>

            </div>

            <div className="showmenu mobail-menu" onClick={() => setMenuState(!menuActive)}>
                <button type="button" className="navbar-toggler open-btn">
                    <span className="icon-bar first-angle"></span>
                    <span className="icon-bar middle-angle"></span>
                    <span className="icon-bar last-angle"></span>
                </button>
            </div>
        </div>
    )
}

export default MobileMenu;