import React from 'react'
import Preloader from '../common/Preloader'
import Header from '../common/Header'
import Banner from '../common/Banner'
import Footer from '../common/Footer'

export default function Hotel() {
  return (
  <>
    
   <div>
        <Preloader/>
  {/* /preload */}
  <div id="wrapper">
    <div id="pagee" className="clearfix">
      {/* Main Header */}
      <Header/>
      {/* End Main Header */}
      <main id="main">
        <Banner/>
        {/* Widget Select Form */}
        {/* Widget archieve tour */}
        <section className="archieve-tour">
          <div className="tf-container">
            <div className="row">
             <HotelSidebar/>
             <HotelListing/>
            </div>
          </div>
        </section>
        {/* Widget archieve tour */}
        <section className="mb--93">
          <div className="tf-container">
            <div className="callt-to-action flex-two">
              <div className="callt-to-action-content flex-three">
                <div className="image">
                  <img src="assets/images/page/ready.png" alt="Image" />
                </div>
                <div className="content">
                  <h2 className="title-call">Ready to adventure and enjoy natural</h2>
                  <p className="des">Lorem ipsum dolor sit amet, consectetur notted adipisicin</p>
                </div>
              </div>
              <img src="assets/images/page/vector4.png" alt className="shape-ab" />
              <div className="callt-to-action-button">
                <a href="#" className="get-call">Let,s get started</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer/>
      {/* Bottom */}
    </div>
    {/* /#page */}
  </div>
  {/* Modal Popup Bid */}
  <a id="scroll-top" className="button-go" />
  <div className="offcanvas offcanvas-end" tabIndex={-1} id="offcanvasRight">
    <div className="offcanvas-header">
      <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close" />
    </div>
    <div className="offcanvas-body">
      <div className="logo-canvas">
        <img src="assets/images/logo.png" alt="image" />
      </div>
      <p className="des">The world’s first and largest digital market
        for crypto collectibles and non-fungible
      </p>
      <ul className="canvas-info">
        <li className="flex-three">
          <i className="icon-noun-mail-5780740-1" />
          <p>Info@webmail.com</p>
        </li>
        <li className="flex-three">
          <i className="icon-Group-9" />
          <p>684 555-0102 490</p>
        </li>
        <li className="flex-three">
          <i className="icon-Layer-19" />
          <p>6391 Elgin St. Celina, NYC 10299</p>
        </li>
      </ul>
      <ul className="social flex-three">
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
            <i className="icon-6" />
          </a>
        </li>
      </ul>
    </div>
  </div>
</div>

  </>
  )
}


function HotelSidebar()
{
    return(
        <>
 <div className="col-lg-4">
                <form action="https://vitourhtml.vercel.app/" className="sider-bar-tour-package">
                  <div className="widget-filter mb-40">
                    <h6 className="title-tour">Search by Filter</h6>
                    <div className="group-select-wrap">
                      <fieldset className="group-select relative mb-22">
                        <i className="icon-Vector-8" />
                        <div className="search-bar-group relative">
                          <label>Destination</label>
                          <div className="nice-select" tabIndex={0}>
                            <span className="current">Location</span>
                            <ul className="list">
                              <li data-value className="option selected focus">Tokyo</li>
                              <li data-value="hongkong" className="option">Hong Kong</li>
                              <li data-value="taiwan" className="option">Taiwan</li>
                              <li data-value="hanoi" className="option">Ha Noi</li>
                              <li data-value="seoul" className="option">Seoul</li>
                            </ul>
                          </div>
                        </div>
                      </fieldset>
                      <fieldset className="group-select relative mb-22">
                        <i className="icon-Vector-22" />
                        <div className="search-bar-group relative">
                          <label>Activities</label>
                          <div className="nice-select" tabIndex={0}>
                            <span className="current">Booking Type</span>
                            <ul className="list">
                              <li data-value className="option selected focus">Booking Type
                              </li>
                              <li data-value="4seat" className="option">4 Seat</li>
                              <li data-value="7seat" className="option">7 Seat</li>
                              <li data-value="12seat" className="option">12 Seat</li>
                              <li data-value="32seat" className="option">32 Seat</li>
                            </ul>
                          </div>
                        </div>
                      </fieldset>
                      <fieldset className="group-select relative mb-22">
                        <i className="icon-Group-111" />
                        <div className="search-bar-group relative">
                          <label>Date</label>
                          <div className="nice-select" tabIndex={0}>
                            <span className="current">Date From</span>
                            <ul className="list">
                              <li data-value className="option selected focus">Date From
                              </li>
                              <li data-value="3-5day" className="option">3-5 day</li>
                              <li data-value="5-7day" className="option">5-7 day</li>
                              <li data-value="7-12day" className="option">7-12 day</li>
                            </ul>
                          </div>
                        </div>
                      </fieldset>
                      <fieldset className="group-select relative mb-22">
                        <i className="icon-user" />
                        <div className="search-bar-group relative">
                          <label>0</label>
                          <div className="nice-select" tabIndex={0}>
                            <span className="current">Guests</span>
                            <ul className="list">
                              <li data-value className="option selected focus">Guests</li>
                              <li data-value="guests5" className="option">5 Guests</li>
                              <li data-value="guests10" className="option">10 Guests</li>
                              <li data-value="guests15" className="option">15 Guests</li>
                            </ul>
                          </div>
                        </div>
                      </fieldset>
                      <fieldset className="group-select relative mb-40">
                        <h6 className="title-tour">Filter By Price</h6>
                        <div className="widget widget-price ">
                          <div id="slider-range2" />
                          <div className="slider-labels">
                            <div>
                              <input type="hidden" name="min-value2" defaultValue />
                              <input type="hidden" name="max-value2" defaultValue />
                            </div>
                            <div className="caption flex-three">
                              <p className="price-range">Price: </p>
                              <div className="number-range">
                                <span id="slider-range-value01" />
                                <span id="slider-range-value02" />
                              </div>
                            </div>
                          </div>
                        </div>{/* /.widget_price */}
                      </fieldset>
                      <fieldset className="group-select relative input-npd mb-22">
                        <div className="search-bar-group relative">
                          <label>0</label>
                          <div className="nice-select" tabIndex={0}>
                            <span className="current">English</span>
                            <ul className="list">
                              <li data-value className="option selected focus">Language
                              </li>
                              <li data-value="chinese" className="option">Chinese</li>
                              <li data-value="japanese" className="option">Japanese</li>
                              <li data-value="russian" className="option">Russian</li>
                            </ul>
                          </div>
                        </div>
                      </fieldset>
                      <fieldset className="group-select relative input-npd mb-22">
                        <div className="search-bar-group relative">
                          <label>Any</label>
                          <div className="nice-select" tabIndex={0}>
                            <span className="current">Month</span>
                            <ul className="list">
                              <li data-value className="option selected focus">Month</li>
                              <li data-value="month1" className="option">1 Month</li>
                              <li data-value="month2" className="option">2 Month</li>
                              <li data-value="month3" className="option">3 Month</li>
                            </ul>
                          </div>
                        </div>
                      </fieldset>
                      <fieldset className="group-select relative input-npd">
                        <div className="search-bar-group relative">
                          <label>Any</label>
                          <div className="nice-select" tabIndex={0}>
                            <span className="current">Duration</span>
                            <ul className="list">
                              <li data-value className="option selected focus">Duration
                              </li>
                              <li data-value="duration15" className="option">15 day</li>
                              <li data-value="duration20" className="option">20 day</li>
                              <li data-value="duration30" className="option">30 day</li>
                            </ul>
                          </div>
                        </div>
                      </fieldset>
                    </div>
                  </div>
                  <div className="widget-filter mb-40">
                    <h6 className="title-tour">Search by Filter</h6>
                    <div className="group-check-box-wrap">
                      <div className="checkbox">
                        <input id="check" type="checkbox" name="check" defaultValue="check" />
                        <label htmlFor="check">10+</label>
                      </div>
                      <div className="checkbox">
                        <input id="check1" type="checkbox" name="check" defaultValue="check" />
                        <label htmlFor="check1">12+</label>
                      </div>
                      <div className="checkbox">
                        <input id="check2" type="checkbox" name="check" defaultValue="check" />
                        <label htmlFor="check2">15+</label>
                      </div>
                      <div className="checkbox">
                        <input id="check3" type="checkbox" name="check" defaultValue="check" />
                        <label htmlFor="check3">Adults</label>
                      </div>
                    </div>
                  </div>
                  <div className="widget-filter mb-40">
                    <h6 className="title-tour">Search by Filter</h6>
                    <div className="group-check-box-wrap">
                      <div className="checkbox">
                        <input id="check4-bar" type="checkbox" name="check" defaultValue="check" />
                        <label htmlFor="check4-bar">Accepts Credit Cards</label>
                      </div>
                      <div className="checkbox">
                        <input id="check5-bar" type="checkbox" name="check" defaultValue="check" />
                        <label htmlFor="check5-bar">Car Parking</label>
                      </div>
                      <div className="checkbox">
                        <input id="check6-bar" type="checkbox" name="check" defaultValue="check" />
                        <label htmlFor="check6-bar">Free Coupons</label>
                      </div>
                      <div className="checkbox">
                        <input id="check7-bar" type="checkbox" name="check" defaultValue="check" />
                        <label htmlFor="check7-bar">Laundry Service</label>
                      </div>
                      <div className="checkbox">
                        <input id="check8-bar" type="checkbox" name="check" defaultValue="check" />
                        <label htmlFor="check8-bar">Outdoor Seating</label>
                      </div>
                      <div className="checkbox">
                        <input id="check9-bar" type="checkbox" name="check" defaultValue="check" />
                        <label htmlFor="check9-bar">Reservations</label>
                      </div>
                      <div className="checkbox">
                        <input id="check10-bar" type="checkbox" name="check" defaultValue="check" />
                        <label htmlFor="check10-bar">Restaurant</label>
                      </div>
                      <div className="checkbox">
                        <input id="check11-bar" type="checkbox" name="check" defaultValue="check" />
                        <label htmlFor="check11-bar">Smoking Allowed</label>
                      </div>
                    </div>
                  </div>
                  <div className="widget-filter-content">
                    <div className="z-index3 relative">
                      <span className="text-main">This Week only</span>
                      <h4 className="title text-white">Enjoy 50% Off</h4>
                      <p className="text-main">&amp; Free cancelation</p>
                      <a href="#" className="booking-now">Booking Now <i className="icon-Vector2" /></a>
                    </div>
                  </div>
                </form>
              </div>
        </>
    );
}


function HotelListing()
{
    return(
        <>
             <div className="col-lg-8 listing-list-car-wrap">
                <form action="https://vitourhtml.vercel.app/" className="tf-my-listing mb-37">
                  <div className="row align-center">
                    <div className="col-sm-5">
                      <p className="showing">Showing <span className="text-main">12</span> of 21 Results
                      </p>
                    </div>
                    <div className="col-sm-7 group-bar-wrap flex-six">
                      <div className="listing-all-wrap">
                        <div className="flex-three">
                          <div className="group-select-recently">
                            <div className="nice-select" tabIndex={0}>
                              <i className="icon-Vector6" /><span className="current">Price</span>
                              <ul className="list">
                                <li data-value className="option selected focus">Price
                                </li>
                                <li data-value="new" className="option">New</li>
                                <li data-value="Recently Added" className="option">Recently
                                  Added</li>
                              </ul>
                            </div>
                          </div>
                          <div className="toolbar-list">
                            <div className="form-group">
                              <a className="btn-display-listing-grid active">
                                <i className="icon-list" />
                              </a>
                            </div>
                            <div className="form-group">
                              <a className="btn-display-listing-list">
                                <i className="icon-Group-1000001297" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </form>
                <div className="listing-list-car-grid mb-60">
                  <div className="tour-listing box-sd">
                    <a href="tour-single.html" className="tour-listing-image">
                      <div className="badge-top flex-two">
                        <span className="feature">Featured</span>
                        <div className="badge-media flex-five">
                          <span className="media"><i className="icon-Group-1000002909" />5</span>
                          <span className="media"><i className="icon-Group-1000002910" />2</span>
                        </div>
                      </div>
                      <img src="assets/images/travel-list/1.jpg" alt="Image Listing" />
                    </a>
                    <div className="tour-listing-content">
                      <span className="map"><i className="icon-Vector4" />United States USA</span>
                      <h3 className="title-tour-list"><a href="tour-single.html">Days and 6 nights
                          From Moscow</a>
                      </h3>
                      <div className="review">
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <span>(1 Review)</span>
                      </div>
                      <div className="icon-box flex-three">
                        <div className="icons flex-three">
                          <i className="icon-time-left" />
                          <span>5 days</span>
                        </div>
                        <div className="icons flex-three">
                          <svg width={21} height={16} viewBox="0 0 21 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4.34766 4.79761C4.34766 2.94013 5.85346 1.43433 7.71094 1.43433C9.56841 1.43433 11.0742 2.94013 11.0742 4.79761C11.0742 6.65508 9.56841 8.16089 7.71094 8.16089C5.85346 8.16089 4.34766 6.65508 4.34766 4.79761Z" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M9.5977 15.1797H2.46098C1.34827 15.1797 0.558268 14.0954 0.898984 13.0362C1.80408 10.222 4.57804 8.18566 7.69301 8.18566C9.17897 8.18566 10.5566 8.64906 11.6895 9.43922" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M17.1035 15.1797V9.02734" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M20.1797 12.1035H14.0273" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span>12 Person</span>
                        </div>
                      </div>
                      <div className="flex-two">
                        <div className="price-box flex-three">
                          <p>From <span className="price-sale">$169.00</span></p>
                          <span className="price">$199.00</span>
                        </div>
                        <div className="icon-bookmark">
                          <i className="icon-Vector-151" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="tour-listing box-sd">
                    <a href="tour-single.html" className="tour-listing-image">
                      <div className="badge-top flex-two">
                        <span className="feature">Featured</span>
                        <div className="badge-media flex-five">
                          <span className="media"><i className="icon-Group-1000002909" />5</span>
                          <span className="media"><i className="icon-Group-1000002910" />2</span>
                        </div>
                      </div>
                      <img src="assets/images/travel-list/2.jpg" alt="Image Listing" />
                    </a>
                    <div className="tour-listing-content">
                      <span className="map"><i className="icon-Vector4" />United States USA</span>
                      <h3 className="title-tour-list"><a href="tour-single.html">Days and 6 nights
                          From Moscow</a>
                      </h3>
                      <div className="review">
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <span>(1 Review)</span>
                      </div>
                      <div className="icon-box flex-three">
                        <div className="icons flex-three">
                          <i className="icon-time-left" />
                          <span>5 days</span>
                        </div>
                        <div className="icons flex-three">
                          <svg width={21} height={16} viewBox="0 0 21 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4.34766 4.79761C4.34766 2.94013 5.85346 1.43433 7.71094 1.43433C9.56841 1.43433 11.0742 2.94013 11.0742 4.79761C11.0742 6.65508 9.56841 8.16089 7.71094 8.16089C5.85346 8.16089 4.34766 6.65508 4.34766 4.79761Z" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M9.5977 15.1797H2.46098C1.34827 15.1797 0.558268 14.0954 0.898984 13.0362C1.80408 10.222 4.57804 8.18566 7.69301 8.18566C9.17897 8.18566 10.5566 8.64906 11.6895 9.43922" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M17.1035 15.1797V9.02734" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M20.1797 12.1035H14.0273" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span>12 Person</span>
                        </div>
                      </div>
                      <div className="flex-two">
                        <div className="price-box flex-three">
                          <p>From <span className="price-sale">$169.00</span></p>
                          <span className="price">$199.00</span>
                        </div>
                        <div className="icon-bookmark">
                          <i className="icon-Vector-151" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="tour-listing box-sd">
                    <a href="tour-single.html" className="tour-listing-image">
                      <div className="badge-top flex-two">
                        <span className="feature">Featured</span>
                        <div className="badge-media flex-five">
                          <span className="media"><i className="icon-Group-1000002909" />5</span>
                          <span className="media"><i className="icon-Group-1000002910" />2</span>
                        </div>
                      </div>
                      <img src="assets/images/travel-list/3.jpg" alt="Image Listing" />
                    </a>
                    <div className="tour-listing-content">
                      <span className="map"><i className="icon-Vector4" />United States USA</span>
                      <h3 className="title-tour-list"><a href="tour-single.html">Days and 6 nights
                          From Moscow</a>
                      </h3>
                      <div className="review">
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <span>(1 Review)</span>
                      </div>
                      <div className="icon-box flex-three">
                        <div className="icons flex-three">
                          <i className="icon-time-left" />
                          <span>5 days</span>
                        </div>
                        <div className="icons flex-three">
                          <svg width={21} height={16} viewBox="0 0 21 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4.34766 4.79761C4.34766 2.94013 5.85346 1.43433 7.71094 1.43433C9.56841 1.43433 11.0742 2.94013 11.0742 4.79761C11.0742 6.65508 9.56841 8.16089 7.71094 8.16089C5.85346 8.16089 4.34766 6.65508 4.34766 4.79761Z" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M9.5977 15.1797H2.46098C1.34827 15.1797 0.558268 14.0954 0.898984 13.0362C1.80408 10.222 4.57804 8.18566 7.69301 8.18566C9.17897 8.18566 10.5566 8.64906 11.6895 9.43922" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M17.1035 15.1797V9.02734" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M20.1797 12.1035H14.0273" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span>12 Person</span>
                        </div>
                      </div>
                      <div className="flex-two">
                        <div className="price-box flex-three">
                          <p>From <span className="price-sale">$169.00</span></p>
                          <span className="price">$199.00</span>
                        </div>
                        <div className="icon-bookmark">
                          <i className="icon-Vector-151" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="tour-listing box-sd">
                    <a href="tour-single.html" className="tour-listing-image">
                      <div className="badge-top flex-two">
                        <span className="feature">Featured</span>
                        <div className="badge-media flex-five">
                          <span className="media"><i className="icon-Group-1000002909" />5</span>
                          <span className="media"><i className="icon-Group-1000002910" />2</span>
                        </div>
                      </div>
                      <img src="assets/images/travel-list/4.jpg" alt="Image Listing" />
                    </a>
                    <div className="tour-listing-content">
                      <span className="map"><i className="icon-Vector4" />United States USA</span>
                      <h3 className="title-tour-list"><a href="tour-single.html">Days and 6 nights
                          From Moscow</a>
                      </h3>
                      <div className="review">
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <span>(1 Review)</span>
                      </div>
                      <div className="icon-box flex-three">
                        <div className="icons flex-three">
                          <i className="icon-time-left" />
                          <span>5 days</span>
                        </div>
                        <div className="icons flex-three">
                          <svg width={21} height={16} viewBox="0 0 21 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4.34766 4.79761C4.34766 2.94013 5.85346 1.43433 7.71094 1.43433C9.56841 1.43433 11.0742 2.94013 11.0742 4.79761C11.0742 6.65508 9.56841 8.16089 7.71094 8.16089C5.85346 8.16089 4.34766 6.65508 4.34766 4.79761Z" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M9.5977 15.1797H2.46098C1.34827 15.1797 0.558268 14.0954 0.898984 13.0362C1.80408 10.222 4.57804 8.18566 7.69301 8.18566C9.17897 8.18566 10.5566 8.64906 11.6895 9.43922" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M17.1035 15.1797V9.02734" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M20.1797 12.1035H14.0273" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span>12 Person</span>
                        </div>
                      </div>
                      <div className="flex-two">
                        <div className="price-box flex-three">
                          <p>From <span className="price-sale">$169.00</span></p>
                          <span className="price">$199.00</span>
                        </div>
                        <div className="icon-bookmark">
                          <i className="icon-Vector-151" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="tour-listing box-sd">
                    <a href="tour-single.html" className="tour-listing-image">
                      <div className="badge-top flex-two">
                        <span className="feature">Featured</span>
                        <div className="badge-media flex-five">
                          <span className="media"><i className="icon-Group-1000002909" />5</span>
                          <span className="media"><i className="icon-Group-1000002910" />2</span>
                        </div>
                      </div>
                      <img src="assets/images/travel-list/5.jpg" alt="Image Listing" />
                    </a>
                    <div className="tour-listing-content">
                      <span className="map"><i className="icon-Vector4" />United States USA</span>
                      <h3 className="title-tour-list"><a href="tour-single.html">Days and 6 nights
                          From Moscow</a>
                      </h3>
                      <div className="review">
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <span>(1 Review)</span>
                      </div>
                      <div className="icon-box flex-three">
                        <div className="icons flex-three">
                          <i className="icon-time-left" />
                          <span>5 days</span>
                        </div>
                        <div className="icons flex-three">
                          <svg width={21} height={16} viewBox="0 0 21 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4.34766 4.79761C4.34766 2.94013 5.85346 1.43433 7.71094 1.43433C9.56841 1.43433 11.0742 2.94013 11.0742 4.79761C11.0742 6.65508 9.56841 8.16089 7.71094 8.16089C5.85346 8.16089 4.34766 6.65508 4.34766 4.79761Z" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M9.5977 15.1797H2.46098C1.34827 15.1797 0.558268 14.0954 0.898984 13.0362C1.80408 10.222 4.57804 8.18566 7.69301 8.18566C9.17897 8.18566 10.5566 8.64906 11.6895 9.43922" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M17.1035 15.1797V9.02734" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M20.1797 12.1035H14.0273" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span>12 Person</span>
                        </div>
                      </div>
                      <div className="flex-two">
                        <div className="price-box flex-three">
                          <p>From <span className="price-sale">$169.00</span></p>
                          <span className="price">$199.00</span>
                        </div>
                        <div className="icon-bookmark">
                          <i className="icon-Vector-151" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="tour-listing box-sd">
                    <a href="tour-single.html" className="tour-listing-image">
                      <div className="badge-top flex-two">
                        <span className="feature">Featured</span>
                        <div className="badge-media flex-five">
                          <span className="media"><i className="icon-Group-1000002909" />5</span>
                          <span className="media"><i className="icon-Group-1000002910" />2</span>
                        </div>
                      </div>
                      <img src="assets/images/travel-list/6.jpg" alt="Image Listing" />
                    </a>
                    <div className="tour-listing-content">
                      <span className="map"><i className="icon-Vector4" />United States USA</span>
                      <h3 className="title-tour-list"><a href="tour-single.html">Days and 6 nights
                          From Moscow</a>
                      </h3>
                      <div className="review">
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <i className="icon-Star" />
                        <span>(1 Review)</span>
                      </div>
                      <div className="icon-box flex-three">
                        <div className="icons flex-three">
                          <i className="icon-time-left" />
                          <span>5 days</span>
                        </div>
                        <div className="icons flex-three">
                          <svg width={21} height={16} viewBox="0 0 21 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4.34766 4.79761C4.34766 2.94013 5.85346 1.43433 7.71094 1.43433C9.56841 1.43433 11.0742 2.94013 11.0742 4.79761C11.0742 6.65508 9.56841 8.16089 7.71094 8.16089C5.85346 8.16089 4.34766 6.65508 4.34766 4.79761Z" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M9.5977 15.1797H2.46098C1.34827 15.1797 0.558268 14.0954 0.898984 13.0362C1.80408 10.222 4.57804 8.18566 7.69301 8.18566C9.17897 8.18566 10.5566 8.64906 11.6895 9.43922" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M17.1035 15.1797V9.02734" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M20.1797 12.1035H14.0273" stroke="currentColor" strokeWidth="1.7" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span>12 Person</span>
                        </div>
                      </div>
                      <div className="flex-two">
                        <div className="price-box flex-three">
                          <p>From <span className="price-sale">$169.00</span></p>
                          <span className="price">$199.00</span>
                        </div>
                        <div className="icon-bookmark">
                          <i className="icon-Vector-151" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-12 ">
                    <ul className="tf-pagination flex-three">
                      <li>
                        <a className="pages-link" href="#"> <i className="icon-29" /></a>
                      </li>
                      <li>
                        <a className="pages-link" href="#">1</a>
                      </li>
                      <li className="pages-item active" aria-current="page">
                        <a className="pages-link" href="#">2</a>
                      </li>
                      <li><a className="pages-link" href="#">3</a></li>
                      <li>
                        <a className="pages-link" href="#"><i className=" icon--1" /></a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
        </>
    );
}
