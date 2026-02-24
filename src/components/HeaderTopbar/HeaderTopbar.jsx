import React from 'react'
import { Link } from 'react-router-dom'

const HeaderTopbar = (props) => {
    return (
        <div className={`topbar ${props.topbarClass}`} style={{ backgroundColor: '#db9e30' }}>
            <div className="container-fluid">
                <div className="row">
                    <div className="col col-lg-12 col-md-12 col-12">
                        <div className="contact-intro" style={{ textAlign: 'center' }}>
                            <ul>
                                <li><i className="fi flaticon-phone-call"></i> +91 98573-56556</li>
                                <li><i className="fi flaticon-email"></i> gashwaprintadvertiser@gmail.com</li>
                                <li><i className="fi flaticon-maps-and-flags"></i> Shimla, Himachal Pradesh</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HeaderTopbar;