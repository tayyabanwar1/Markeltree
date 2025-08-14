"use client";
import React from "react";
import { BreadCrumb } from "@/components/breadcrumb/BreadCrumb";
import BlogPostContent from "../../../components/blog/BlogPostContent";
import ClientLayout from "../../../components/layouts/ClientLayout";

const blogData = {
  id: 2,
  date: "15",
  month: "June",
  thumbFull: "b-details-feature.jpg",
  author: "admin",
  authorIcon: "fa-solid fa-user",
  comments: "05",
  commentsIcon: "fa-solid fa-comments",
  title: "Uncommon Blockchain Use Cases: Reasons How It Benefits Past Cryptocurrency!",
  text: `Uncommon Blockchain Use Cases: Reasons How It Benefits Past Cryptocurrency!`,
  blogPostLink: "blog-details",
  btnText: "Read More",
  btnIcon: "fa-solid fa-arrow-right",
};

const BlogDetailsPage2 = () => {
  return (
    <ClientLayout>
      <BreadCrumb pageTitle={blogData.title} breadcrumb="Blog Details" />
      <BlogPostContent blogData={blogData} />
    </ClientLayout>
  );
};

export default BlogDetailsPage2;
