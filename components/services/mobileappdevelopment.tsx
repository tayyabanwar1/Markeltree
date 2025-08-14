import React from "react";
import Image from "next/image";
import Link from "next/link";

const MobileAppDevelopment = () => {
  return (
    <>
      <div className="service-details-page">
        <div className="container">
          <div className="row gy-5">
            <div className="col-lg-8">
              <div className="row gy-4 mb-30">
                <div className="col-xxl-6">
                  <div className="te-info-card style-3">
                    <div className="te-info-card-inner">
                      <div className="te-content-wrapper">
                        <div className="te-title-wrapper">
                          <div className="icon">
                            <Image
                              src="/images/icon/info-card/v-3/icon-1.png"
                              alt="icon"
                              width={35}
                              height={35}
                            />
                          </div>
                        </div>
                        <div className="content">
                          <h3 className="title">Game Development</h3>
                          <p className="desc">
                            The gaming industry has become a global powerhouse
                            in the media entertainment sector because it can
                            entertain people of all ages, races, and income
                            levels. Gamers have liked games for a long time
                            because they are fun and challenging. In the past,
                            video games were just for fun.
                          </p>
                        </div>
                      </div>
                      <p>
                        Now, they can be used for training, education, and even
                        getting better. Thanks to new ideas in the gaming
                        industry, gaming is being used for more than just fun.
                        It has real benefits in areas like health, education,
                        and more.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-6">
                  <div className="te-info-card style-3">
                    <div className="te-info-card-inner">
                      <div className="te-content-wrapper">
                        <div className="te-title-wrapper">
                          <div className="icon">
                            <Image
                              src="/images/icon/info-card/v-3/icon-2.png"
                              alt="icon"
                              width={35}
                              height={35}
                            />
                          </div>
                        </div>
                        <div className="content">
                          <h3 className="title">Innovative Solutions</h3>
                          <p className="desc">
                            Our team is dedicated to creating innovative
                            solutions that push the boundaries of what&apos;s
                            possible in mobile app development.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileAppDevelopment;
