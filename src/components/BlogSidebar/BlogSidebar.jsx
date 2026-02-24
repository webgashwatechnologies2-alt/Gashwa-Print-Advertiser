import React from 'react';
import { Link } from 'react-router-dom'
import about from '../../images/blog/about-widget.jpg'
import blogs from '../../api/blogs'

const SubmitHandler = (e) => {
    e.preventDefault()
}

const ClickHandler = () => {
    window.scrollTo(10, 0);
}

const BlogSidebar = (props) => {
    return (
        <div className={`col col-lg-4 col-12 ${props.blLeft}`}>
            <div className="blog-sidebar">
                <div className="widget about-widget">
                    <div className="img-holder">
                        <img src={about} alt="" />
                    </div>
                    <h4>Gashwa Admin</h4>
                    <p>Expert in printing and signage solutions. Delivering excellence in advertising and branding for your business.</p>
                    <div className="social">
                        <ul className="clearfix">
                            <li><Link onClick={ClickHandler} to="/"><i className="ti-facebook"></i></Link></li>
                            <li><Link onClick={ClickHandler} to="/"><i className="ti-twitter-alt"></i></Link></li>
                            <li><Link onClick={ClickHandler} to="/"><i className="ti-linkedin"></i></Link></li>
                            <li><Link onClick={ClickHandler} to="/"><i className="ti-pinterest"></i></Link></li>
                        </ul>
                    </div>
                </div>
                <div className="widget search-widget">
                    <h3>Search Here</h3>
                    <form onSubmit={SubmitHandler}>
                        <div>
                            <input type="text" className="form-control" placeholder="Search Post.." />
                            <button type="submit"><i className="ti-search"></i></button>
                        </div>
                    </form>
                </div>
                <div className="widget category-widget">
                    <h3>Post Categories</h3>
                    <ul>
                        <li><Link onClick={ClickHandler} to="/blog">Signage Design<span>5</span></Link></li>
                        <li><Link onClick={ClickHandler} to="/blog">Marketing Tips<span>7</span></Link></li>
                        <li><Link onClick={ClickHandler} to="/blog">Event Branding<span>3</span></Link></li>
                        <li><Link onClick={ClickHandler} to="/blog">UV Printing<span>6</span></Link></li>
                        <li><Link onClick={ClickHandler} to="/blog">LED Solutions<span>2</span></Link></li>
                        <li><Link onClick={ClickHandler} to="/blog">Corporate Identity<span>8</span></Link></li>
                    </ul>
                </div>
                <div className="widget recent-post-widget">
                    <h3>Related Posts</h3>
                    <div className="posts">
                        {blogs.map((blog, bl) => (
                            <div className="post" key={bl}>
                                <div className="img-holder">
                                    <img src={blog.screens} alt="" />
                                </div>
                                <div className="details">
                                    <h4><Link onClick={ClickHandler} to={`/blog-single/${blog.slug}`}>{blog.title}</Link></h4>
                                    <span className="date">{blog.create_at}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="widget tag-widget">
                    <h3>Tags</h3>
                    <ul>
                        <li><Link onClick={ClickHandler} to="/service">Printing</Link></li>
                        <li><Link onClick={ClickHandler} to="/service">Signage</Link></li>
                        <li><Link onClick={ClickHandler} to="/service">Advertising</Link></li>
                        <li><Link onClick={ClickHandler} to="/service">Branding</Link></li>
                        <li><Link onClick={ClickHandler} to="/service">LED-Boards</Link></li>
                        <li><Link onClick={ClickHandler} to="/service">Flex-Printing</Link></li>
                        <li><Link onClick={ClickHandler} to="/service">Marketing</Link></li>
                        <li><Link onClick={ClickHandler} to="/service">Stationery</Link></li>
                        <li><Link onClick={ClickHandler} to="/service">UV-Printing</Link></li>
                    </ul>
                </div>
            </div>
        </div>
    )

}

export default BlogSidebar;
