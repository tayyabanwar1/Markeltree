"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const AboutV6 = () => {
  return (
    <>
      <div className="about-feature-area">
        <div className="circle-drop-shadow"></div>
        <div className="container">
          <div className="row gy-4 align-items-center">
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
                      <span className="short-title">Our Code</span>
                    </div>
                    <h2 className="title">
                      Our Code&apos;s Foundation in Culture and Values
                    </h2>
                    <p>
                      A dedicated team is the driving force behind every
                      project&apos;s success. Our staff is spread out throughout the
                      world, yet we all have a common culture that brings us
                      together:
                    </p>
                    <p>
                      <ul>
                        <li>
                          Honesty: Everything that we create is ours to keep.
                        </li>
                        <li>
                          Speed: We are nimble and can make improvements
                          quickly.
                        </li>
                        <li>
                          Interest: We continually gain knowledge, refine, and
                          improve our skills.
                        </li>
                      </ul>
                    </p>
                    <p>
                      The belief that quality is non-negotiable is at the deep
                      soul of our artistic affiliation. All in all, Markeltree&apos;s
                      everyday customers are not just our clients, but our
                      co-creators.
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
                  src="/images/about/Teasar Images-5.jpg"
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
                  src="/images/about/Teasar Images-6.jpg"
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
                      <span className="short-title">Our Collaborations</span>
                    </div>
                    <h2 className="title">
                      Embracing the Unexpected: Ongoing Collaboration
                    </h2>
                    <p>
                      Neither we nor technology ever rest on our laurels.
                      Following the launch of your platform, we provide
                      continuous support in the form of updates, bug fixes, and
                      new features. We are available for you throughout the
                      whole product lifetime, whether it&apos;s ensuring compliance,
                      implementing user-requested additions, or expanding your
                      database.
                    </p>
                    <p>
                      Our strategic thinking relationship is equally as
                      important as our technical execution when it comes to
                      retaining clients. We expect difficulties. We propose
                      remedies. Building what your users need is our priority,
                      not simply what you ask for.
                    </p>
                    <p>
                      We also provide advice on technical matters, UX
                      evaluations, and updates. As for the Maximizing
                      conversions and the Documentation of the codebase and
                      handover, you won&apos;t get problems, but solutions beyond
                      your current problems. All in all, our role changes as
                      your app&apos;s success increases; it doesn&apos;t terminate when it
                      goes live.
                    </p>
                  </div>
                </div>
              </div>
             
            </motion.div> <div className="text-center max-w-3xl mx-auto">
                <h2>
                  Markeltree: Sincere Answers for Forward-Thinking Programs
                </h2>
                <p>
                  We don’t just build products — we co-create the future with
                  you.
                </p>
              </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutV6;
