import React from "react";
import Image from "next/image";

const GameDevelopmentDetails = () => {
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
                          <h3 className="title">A Fun Way to Change Lives</h3>
                          <p className="desc">
                            The gaming industry has grown from a simple hobby to
                            a complicated and game-changing part of the economy.
                            People play video games for a lot of different
                            reasons, such as to have fun, challenge their minds,
                            interact with others, and feel competitive.
                          </p>
                        </div>
                      </div>
                      <div className="space-y-4 text-white text-base leading-relaxed">
                        <p>
                          <strong>Benefits for the Mind and Heart:</strong>
                          Playing video games often can help you think more
                          clearly, solve problems, and react more quickly. A lot
                          of games, especially puzzle games, require you to be
                          able to think strategically, plan, and make decisions
                          in a split second. These games help you remember
                          things better, stay focused, and understand complex
                          ideas.
                        </p>
                        <p>
                          Games make players feel many things through stories,
                          character development, and interesting settings. When
                          players connect emotionally with the characters and
                          stories, the experience becomes more meaningful.
                        </p>
                        <p>
                          <strong>Use in Therapy:</strong> Cybertherapy is one
                          way that video games can help people with mental
                          health problems like anxiety, PTSD, and others by
                          putting them in virtual situations. Gaming is making
                          an even bigger splash where gaming and treatment meet.
                        </p>
                        <p>
                          Playing games is becoming a social force that changes
                          our culture in fun and functional ways, showing that
                          it&apos;s more than just a hobby. We are experts at making
                          2D, 3D, and mini-games that put the user experience,
                          innovation, and engagement first. We can make your
                          idea for a simple mobile game or a complicated
                          multiplayer masterpiece come true.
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
    </>
  );
};

export default GameDevelopmentDetails;