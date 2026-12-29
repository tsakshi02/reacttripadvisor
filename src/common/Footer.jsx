import React from 'react'

export default function Footer() {
    return (
        <>

            <footer className="footer footer-style1">
                <div className="tf-container">
                    <div className="footer-main">
                        <div className="footer-logo">
                            <div className="logo-footer">
                                <img src="assets/images/logo2.png" alt />
                            </div>
                            <p className="des-footer">The world’s first and largest digital market
                                for crypto collectibles and non-fungible
                            </p>
                            <ul className="footer-info">
                                <li className="flex-three">
                                    <i className="icon-noun-mail-5780740-1" />
                                    <p>Info@webmail.com</p>
                                </li>
                                <li className="flex-three">
                                    <i className="icon-Group-9" />
                                    <p><a href="tel:684 555-0102 490">684 555-0102 490</a></p>
                                </li>
                                <li className="flex-three">
                                    <i className="icon-Layer-19" />
                                    <p>6391 Elgin St. Celina, NYC 10299</p>
                                </li>
                            </ul>
                        </div>
                        <div className="footer-service">
                            <h5 className="title">Services Req</h5>
                            <ul className="footer-menu">
                                <li>
                                    <a href="about-us.html">About Us</a>
                                </li>
                                <li>
                                    <a href="gallery.html">Gallery</a>
                                </li>
                                <li>
                                    <a href="team.html">Our Team</a>
                                </li>
                                <li>
                                    <a href="blog.html">Blog Insights</a>
                                </li>
                                <li>
                                    <a href="contact/index.html">Contact</a>
                                </li>
                            </ul>
                        </div>
                        <div className="footer-gallery">
                            <h5 className="title">Gallery</h5>
                            <div className="gallery-img">
                                <a href="assets/images/gallery/gl1.jpg" data-fancybox="gallery">
                                    <img src="assets/images/gallery/gl1.jpg" alt="image gallery" />
                                </a>
                                <a href="assets/images/gallery/gl2.jpg" data-fancybox="gallery">
                                    <img src="assets/images/gallery/gl2.jpg" alt="image gallery" />
                                </a>
                                <a href="assets/images/gallery/gl3.jpg" data-fancybox="gallery">
                                    <img src="assets/images/gallery/gl3.jpg" alt="image gallery" />
                                </a>
                                <a href="assets/images/gallery/gl4.jpg" data-fancybox="gallery">
                                    <img src="assets/images/gallery/gl4.jpg" alt="image gallery" />
                                </a>
                                <a href="assets/images/gallery/gl5.jpg" data-fancybox="gallery">
                                    <img src="assets/images/gallery/gl5.jpg" alt="image gallery" />
                                </a>
                                <a href="assets/images/gallery/gl6.jpg" data-fancybox="gallery">
                                    <img src="assets/images/gallery/gl6.jpg" alt="image gallery" />
                                </a>
                            </div>
                        </div>
                        <div className="footer-newsletter">
                            <h5 className="title">Newsletter</h5>
                            <form action="https://vitourhtml.vercel.app/" id="footer-form">
                                <div className="input-wrap flex-three">
                                    <input type="email" placeholder="Enter Email Adress" />
                                    <button type="submit"><i className="icon-paper-plane" /></button>
                                </div>
                                <div className="check-form flex-three">
                                    <i className="icon-Vector-121" />
                                    <p>I agree to all your terms and policies</p>
                                </div>
                            </form>
                            <ul className="social-ft flex-three">
                                <li>
                                    <a href="#">
                                        <i className="icon-icon-2" />
                                    </a>
                                </li>
                                <li>
                                    <a href="#">
                                        <i className="icon-x" />
                                    </a>
                                </li>
                                <li>
                                    <a href="#">
                                        <i className="icon-8" />
                                    </a>
                                </li>
                                <li>
                                    <a href="#">
                                        <i className="icon-2" />
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="row footer-bottom">
                        <div className="col-md-6">
                            <p className="copy-right">Copyright © 2024 by <a href="#" className="text-main">Themesflat.</a> All
                                Rights Reserved</p>
                        </div>
                        <div className="col-md-6">
                            <ul className="social flex-six">
                                <li>
                                    <a href="#">
                                        <i className="icon-icon-2" />
                                    </a>
                                </li>
                                <li>
                                    <a href="#">
                                        <i className="icon-x" />
                                    </a>
                                </li>
                                <li>
                                    <a href="#">
                                        <i className="icon-icon_03" />
                                    </a>
                                </li>
                                <li>
                                    <a href="#">
                                        <i className="icon-2" />
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}
