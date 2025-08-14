'use client';

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import dynamic from "next/dynamic";

const BreadCrumb = dynamic(() => import('@/components/breadcrumb/BreadCrumb').then((mod) => mod.BreadCrumb), { ssr: false });
const MainMenu = dynamic(() => import('@/components/header/MainMenu'), { ssr: false });

const ServiceDetailsPage = () => {
  const searchParams = useSearchParams();
  const [service, setService] = useState(null);

  useEffect(() => {
    const id = searchParams.get("id");

    const services = {
      "1": {
        title: "Blockchain Development",
        description:
          "Blockchain technology is revolutionizing industries by providing secure, transparent, and decentralized solutions. Our blockchain development services help businesses leverage this technology for various applications, including smart contracts, cryptocurrency, and supply chain management.",
      },
      "2": {
        title: "Game Development",
        description:
          "The gaming industry has become a global powerhouse in the media entertainment sector. Our game development services include creating 2D, 3D, and mini-games that prioritize user experience, innovation, and engagement.",
      },
      "3": {
        title: "Mobile App Development",
        description:
          "We specialize in creating high-quality mobile applications for iOS and Android platforms. Our mobile app development services focus on delivering user-friendly, feature-rich apps tailored to your business needs.",
      },
      "4": {
        title: "Custom Web Application",
        description:
          "Our custom web application development services provide businesses with scalable, secure, and feature-rich web solutions. We design and develop applications that meet your unique requirements and enhance your online presence.",
      },
      "5": {
        title: "Software Solution",
        description:
          "We offer comprehensive software solutions to streamline your business processes and improve efficiency. Our services include custom software development, integration, and maintenance to ensure your business stays ahead in the digital age.",
      },
    };

    setService(services[id || ""] || null);
  }, [searchParams]);

  if (!service) {
    return <p>Loading...</p>;
  }

  return (
    <div className="service-details-page">
      <MainMenu />
      <BreadCrumb pageTitle={service.title} breadcrumb={service.title} />
      <div className="container">
        <h1 className="title">{service.title}</h1>
        <p className="description">{service.description}</p>
      </div>
    </div>
  );
};

export default ServiceDetailsPage;
