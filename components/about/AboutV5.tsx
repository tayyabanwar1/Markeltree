"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const AboutV5 = () => {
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
                      <span className="short-title">About Blockchain Development</span>
                    </div>
                    <h2 className="title">
                      Blockchain Is Here to Stay, Not Some Far Away Future
                    </h2>
                    <p>
                      The concept of a decentralized web is rapidly becoming a
                      reality. Customers can harness the potential of
                      decentralized technology with our assistance, whether
                      through NFT minting platforms or enterprise-level
                      blockchain interfaces. At Markeltree, we create safe,
                      efficient, and ecosystem-agnostic smart contracts and
                      blockchain applications. Whether you&apos;re introducing a
                      token, building a decentralized autonomous organization
                      (DAO), or implementing supply chain traceability, we will
                      design a secure, scalable, and user-friendly solution
                      tailored to your needs.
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
                  src="/images/about/Teasar Images-3.jpg"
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
                  src="/images/about/Teasar Images-4.jpg"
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
                      <span className="short-title">Our Customer Services</span>
                    </div>
                    <h2 className="title">
                      Our Customer Service And The Motives Behind It
                    </h2>
                    <p>
                      Markeltree believes in and follows the ideology that a
                      customer is beyond just &quot;service.&quot; We provide a foundation
                      for startups and support the growth of existing products.
                      From startup to expansion, we&apos;re here to help companies
                      want to get their products to investors quickly by
                      developing minimum viable products. To say more, some SMEs
                      want to digitize their services or automate their
                      processes. And the obvious point of how businesses that
                      are updating their infrastructure or introducing new
                      digital products.
                    </p>
                    <p>
                      Our strategic thinking relationship is equally as
                      important as our technical execution when it comes to
                      retaining clients. We expect difficulties. We propose
                      remedies. Building what your users need is our priority,
                      not simply what you ask for.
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

export default AboutV5;
