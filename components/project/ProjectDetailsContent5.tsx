"use client";
import React from "react";
import Image from "next/image";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

const ProjectDetailsContent5 = () => {
  return (
    <>
      <div className="project-details-page">
        <div className="container">
          <div className="row gy-5">
            <div className="col-12">
              <div className="project-details">
                <div className="content">
                  <div className="text">
                    <h2 className="title">Project 5</h2>
                  </div>
                </div>

                {/* Image Carousel */}
                <div className="image-carousel mt-4">
                  <Carousel
                    showThumbs={false}
                    showStatus={false}
                    autoPlay={false}
                    infiniteLoop
                    interval={1500}
                    stopOnHover
                  >
                    <div>
                      <Image
                        src="/images/project/C1.jpg"
                        alt="Project Image 1"
                        width={1290}
                        height={345}
                        layout="responsive"
                      />
                    </div>
                    <div>
                      <Image
                        src="/images/project/C2.jpg"
                        alt="Project Image 2"
                        width={1290}
                        height={345}
                        layout="responsive"
                      />
                    </div>
                    <div>
                      <Image
                        src="/images/project/C3.jpg"
                        alt="Project Image 3"
                        width={1290}
                        height={345}
                        layout="responsive"
                      />
                    </div>
                    <div>
                      <Image
                        src="/images/project/E4.jpg"
                        alt="Project Image 4"
                        width={1290}
                        height={345}
                        layout="responsive"
                      />
                    </div>
                  </Carousel>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProjectDetailsContent5;
