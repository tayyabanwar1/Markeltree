"use client";
import React from "react";
import { BreadCrumb } from "@/components/breadcrumb/BreadCrumb";
import BlogPostContent from "@/components/blog/BlogPostContent1";
import ClientLayout from "@/components/layouts/ClientLayout";
import BlogPostContent1 from "@/components/blog/BlogPostContent1";

const blogData = {
  id: 1,
  date: "10",
  month: "July",
  thumbFull: "unnamed.jpg",
  author: "editor",
  authorIcon: "fa-solid fa-user",
  comments: "10",
  commentsIcon: "fa-solid fa-comments",
  title: "When Machine Intelligence Wins Significantly With Decentralized Protection",
  text: `As 2025 continues with avid digital trends. As well as how
  83 % of financial firms are relying on artificial
  intelligence for their whole economic calculations. No
  less, to safeguard their company’s private data, along
  with the user’s transaction system. Not to forget that
  despite having the capacity to crack today’s cloud
  encryption within four minutes. As well as how it reduces
  the energy costs compared to it. During the recent
  incidents, the public noticed how local AI improves data
  privacy and security goes beyond a revolutionary
  development. All in all, AI proves that it isn’t a threat
  to various jobs as many during the release of ChatGPT. In
  fact, it has its way of making our execution more
  productive.`,
  blogPostLink: "blog-details",
  btnText: "Read More",
  btnIcon: "fa-solid fa-arrow-right",
};

const BlogDetailsPage1 = () => {
  return (
    <ClientLayout>
      <BreadCrumb pageTitle={blogData.title} breadcrumb="Blog Details" />
      <BlogPostContent1 blogData={blogData} />
    </ClientLayout>
  );
};

export default BlogDetailsPage1;
