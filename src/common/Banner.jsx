import React from 'react'

export default function Banner() {
  return (
   <>
             <section className="breadcumb-section">
          <div className="tf-container">
            <div className="row">
              <div className="col-lg-12 center z-index1">
                <h1 className="title">Tour Package v2</h1>
                <ul className="breadcumb-list flex-five">
                  <li><a href="index.html">Home</a></li>
                  <li><span>Tour Package</span></li>
                </ul>
                <img className="bcrumb-ab" src="assets/images/page/mask-bcrumb.png" alt />
              </div>
            </div>
          </div>
        </section>
        {/* Widget Select Form */}
        <div className="mt--82 z-index3 relative">
          <div className="tf-container">
            <div className="row">
              <div className="col-lg-12">
                <div className="search-form-widget-slider relative">
                  <form action="https://vitourhtml.vercel.app/" id="search-form-slider">
                    <div className="flex wd-search">
                      <div className="form-group flex">
                        <i className="icon-18" />
                        <div className="search-bar-group">
                          <label>Destination</label>
                          <div className="nice-select" tabIndex={0}>
                            <span className="current">Melborn ,Australia</span>
                            <ul className="list">
                              <li data-value className="option selected">Melborn ,Australia
                              </li>
                              <li data-value="hanoi" className="option">HaNoi ,Vietnam</li>
                              <li data-value="tolyo" className="option">Tokyo , Janpan</li>
                              <li data-value="korea" className="option">Seoul , Korea</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="form-group flex">
                        <i className="icon-hiking-1-1 " />
                        <div className="search-bar-group">
                          <label>Type</label>
                          <div className="nice-select" tabIndex={0}>
                            <span className="current">Booking Type</span>
                            <ul className="list">
                              <li data-value className="option selected">Booking Type</li>
                              <li data-value="booking" className="option">Booking Type</li>
                              <li data-value="booking" className="option">Booking Type</li>
                              <li data-value="booking" className="option">Booking Type</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="form-group flex">
                        <i className=" icon-time-left " />
                        <div className="search-bar-group">
                          <label>Duration</label>
                          <div className="nice-select" tabIndex={0}>
                            <span className="current">2-4 days tour</span>
                            <ul className="list">
                              <li data-value className="option selected">2-4 days tour</li>
                              <li data-value="booking" className="option">3-6 days tour</li>
                              <li data-value="booking" className="option">4-8 days tour</li>
                              <li data-value="booking" className="option">5-10 days tour</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="form-group flex">
                        <i className="icon-user" />
                        <div className="search-bar-group">
                          <label>Guests</label>
                          <input type="text" defaultValue={0} />
                        </div>
                      </div>
                      <div className="form-group flex-two">
                        <div className="icon-icon-filter">
                          <i className="icon-14" />
                        </div>
                        <a href="#" className="btn-search"><i className="icon-Vector5" />Search</a>
                      </div>
                    </div>
                    <div className="wd-search-form">
                      <div className="input-group-grid">
                        <fieldset className="group-select relative ">
                          <label>Filter By Price</label>
                          <div className="widget widget-price ">
                            <div id="slider-range" />
                            <div className="slider-labels">
                              <div>
                                <input type="hidden" name="min-value" defaultValue />
                                <input type="hidden" name="max-value" defaultValue />
                              </div>
                              <div className="caption flex-three">
                                <p className="price-range">Price: </p>
                                <div className="number-range">
                                  <span id="slider-range-value1" />
                                  <span id="slider-range-value2" />
                                </div>
                              </div>
                            </div>
                          </div>{/* /.widget_price */}
                        </fieldset>
                        <fieldset className="group-select relative input-npd ">
                          <div className="search-bar-group relative">
                            <label>0</label>
                            <div className="nice-select" tabIndex={0}>
                              <span className="current">English</span>
                              <ul className="list">
                                <li data-value className="option selected focus">Language</li>
                                <li data-value="language1" className="option">Japan</li>
                                <li data-value="language2" className="option">Vietnames</li>
                                <li data-value="language3" className="option">Korea</li>
                              </ul>
                            </div>
                          </div>
                        </fieldset>
                        <fieldset className="group-select relative input-npd ">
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
                                <li data-value className="option selected focus">Duration</li>
                                <li data-value="duration1" className="option">10-15 day</li>
                                <li data-value="duration2" className="option">15-30 day</li>
                                <li data-value="duration3" className="option">20-30 day</li>
                              </ul>
                            </div>
                          </div>
                        </fieldset>
                        <div className="group-check-box-wrap">
                          <div className="checkbox">
                            <input id="check4" type="checkbox" name="check" defaultValue="check" />
                            <label htmlFor="check4">Accepts Credit Cards</label>
                          </div>
                          <div className="checkbox">
                            <input id="check5" type="checkbox" name="check" defaultValue="check" />
                            <label htmlFor="check5">Car Parking</label>
                          </div>
                        </div>
                        <div className="group-check-box-wrap">
                          <div className="checkbox">
                            <input id="check6" type="checkbox" name="check" defaultValue="check" />
                            <label htmlFor="check6">Free Coupons</label>
                          </div>
                          <div className="checkbox">
                            <input id="check7" type="checkbox" name="check" defaultValue="check" />
                            <label htmlFor="check7">Laundry Service</label>
                          </div>
                        </div>
                        <div className="group-check-box-wrap">
                          <div className="checkbox">
                            <input id="check8" type="checkbox" name="check" defaultValue="check" />
                            <label htmlFor="check8">Outdoor Seating</label>
                          </div>
                          <div className="checkbox">
                            <input id="check9" type="checkbox" name="check" defaultValue="check" />
                            <label htmlFor="check9">Reservations</label>
                          </div>
                        </div>
                        <div className="group-check-box-wrap">
                          <div className="checkbox">
                            <input id="check10" type="checkbox" name="check" defaultValue="check" />
                            <label htmlFor="check10">Restaurant</label>
                          </div>
                          <div className="checkbox">
                            <input id="check11" type="checkbox" name="check" defaultValue="check" />
                            <label htmlFor="check11">Smoking Allowed</label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>

   </>
  )
}
