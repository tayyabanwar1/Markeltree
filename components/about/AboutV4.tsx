"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const AboutV4 = () => {
  return (
    <>
      <div className="about-feature-area">
        <div className="circle-drop-shadow"></div>
        <div className="container">
          <div className="row gy-4 align-items-center">
            <div className="text-center max-w-3xl mx-auto">
              <h1>Making Customized Software for the Modern Age</h1>
              <p>
                Custom software development is one of the ways we help
                businesses reach their next level of success due to a
                Combination of Machine Learning, Development of Smart Contracts,
                and Blockchain Technology. What else is to say is how we partake
                in the game of Architecture for Web and Mobile Applications. As
                well as how there&apos;s room for a UX/UI Product Engineer. Thus, we
                keep our clients continuously updated along with our system.
              </p>
            </div>
            <motion.div
              className="col-lg-6 order-2 order-lg-1"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.1, duration: 1.5, ease: "easeOut" }}
            >
              <div className="about-us-card">
                <div className="te-section-title">
                  <div className="te-section-content">
                    <div className="short-title-wrapper">
                      <span className="short-title">Our Values</span>
                    </div>
                    <h2 className="title">
                      Pillars Of Our Services And Ambition
                    </h2>
                    <p>
                      In the 2020s and beyond, your technology stack is more
                      than just a tool; it&apos;s what keeps your business going.
                      Markeltree&apos;s specialty is building, improving, and growing
                      digital platforms from the ground up. Our combination of a
                      small, nimble studio with the resources of a large,
                      all-encompassing agency makes us an ideal fit for both
                      giant corporations and rapidly expanding startups. And
                      yes, for every authentic service, we dive into our pillars
                      that govern our values for our customers and the services
                      we provide for them. Three main pillars support everything
                      at Markeltree, from services to interactions to lines of
                      code:
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="col-lg-6 col-xl-5  offset-xl-1 order-1 order-lg-2"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.2, duration: 1.5, ease: "easeOut" }}
            >
              <div className="image-card">
                <Image
                  className="tilt-animate"
                  src="/images/about/Teasar Images-1.jpg"
                  alt="icon"
                  width={526}
                  height={386}
                />
              </div>
            </motion.div>
          </div>
          <div className="row gy-4 align-items-center mt-30">
            <motion.div
              className="col-lg-6 col-xl-5"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.2, duration: 1.5, ease: "easeOut" }}
            >
              <div className="image-card">
                <Image
                  className="tilt-animate"
                  src="/images/about/Teasar Images-2.jpg"
                  alt="icon"
                  width={526}
                  height={386}
                />
              </div>
            </motion.div>
            <motion.div
              className="col-lg-6 col-xl-6 offset-xl-1"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.1, duration: 1.5, ease: "easeOut" }}
            >
              <div className="about-us-card">
                <div className="te-section-title">
                  <div className="te-section-content">
                    <div className="short-title-wrapper">
                      <span className="short-title">Your Benefit</span>
                    </div>
                    <h2 className="title">
                      Software Doesn&apos;t Just Provide Assistance, But Aids In
                      Smarter Work
                    </h2>
                    <p>
                      At a time when AI is no longer seen as a luxury but as a
                      necessity, Markeltree maintains that AI should be seen as
                      a tool to enhance human ingenuity and efficiency, rather
                      than a substitute for it. To enhance your users&apos;
                      experience and save you time and money, we design features
                      driven by AI. Pattern recognition, behavior prediction,
                      content customization, picture analysis, and more are all
                      made possible with our AI integration, which goes beyond
                      mere automation. Important examples include the likes of
                      Data visualizations for prediction, along with the
                      Classification and moderation of content. Meanwhile, the
                      discoveries and searches driven by AI have also become a
                      crucial factor for the maintenance of our services. To add
                      more, there the dialog tools such as speech applications
                      and chatbots to answer your queries as a backup. No less,
                      the algorithms for our online store have advanced levels
                      of personalization. For every AI-driven solution, our
                      engineers make sure it&apos;s scalable, transparent, and
                      performs well by working with top ML libraries and
                      platforms.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutV4;
