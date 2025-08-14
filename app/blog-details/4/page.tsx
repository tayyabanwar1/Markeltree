"use client";
import React from "react";
import { BreadCrumb } from "@/components/breadcrumb/BreadCrumb";
import BlogPostContent from "../../../components/blog/BlogPostContent";
import ClientLayout from "../../../components/layouts/ClientLayout";
import BlogPostContent2 from "@/components/blog/BlogPostContent2";

const blogData = {
  id: 4,
  date: "15",
  month: "June",
  thumbFull: "cover.jpeg",
  author: "admin",
  authorIcon: "fa-solid fa-user",
  comments: "05",
  commentsIcon: "fa-solid fa-comments",
  title: "The Best Way To Find A Website Builder In 2024:  Avoid Software Development Mistakes That Will Drain Money And Sink Your Ppc Investment",
  text: `Uncommon Blockchain Use Cases: Reasons How It Benefits Past Cryptocurrency!`,
  blogPostLink: "blog-details",
  btnText: "Read More",
  btnIcon: "fa-solid fa-arrow-right",
};

const BlogDetailsPage3 = () => {
  return (
    <ClientLayout>
      <BreadCrumb pageTitle={blogData.title} breadcrumb="Blog Details" />
      <BlogPostContent2 blogData={blogData} />
    </ClientLayout>
  );
};

export default BlogDetailsPage3;
