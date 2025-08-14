"use client";

import FaqV1 from "@/components/faq/FaqV1";
import LatestServiceV1 from "@/components/latestService/LatestServiceV1";
import ProjectV1 from "@/components/project/ProjectV1";
import SliderV2 from "@/components/slider/SliderV2";
import TestimonialV3 from "@/components/testimonial/TestimonialV3";
import BlogV1 from "@/components/blog/BlogV1";
import AboutV2 from "@/components/about/AboutV2";
import LatestServiceV2 from "@/components/latestService/LatestServiceV2";
import ProjectV2 from "@/components/project/ProjectV2";
import FaqV2 from "@/components/faq/FaqV2";
import PricingPlansStyleTwo from "@/components/pricingPlans/PricingPlansStyleTwo";
import MarqueeSliderV1 from "@/components/marqueeSlider/MarqueeSliderV1";
import ClientLayout from "@/components/layouts/ClientLayout";
import HeroVideo from "@/components/hero/HeroVideo";
import SliderV3 from "@/components/slider/SliderV3";

export default function HomePage() {
  return (
    <ClientLayout>
      <div>
        <HeroVideo />
        <AboutV2 />
        <LatestServiceV1 />
        <br />
        <ProjectV2 />
        <MarqueeSliderV1 />
        <TestimonialV3 />
        <FaqV1 />
        <BlogV1 />
      </div>
    </ClientLayout>
  );
}
