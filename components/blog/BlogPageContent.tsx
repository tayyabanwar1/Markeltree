"use client";
import React, { useState } from "react";
import Link from "next/link";
import ModalVideo from "react-modal-video";
import Pagination from "../others/Pagination";
import SearchWidget from "../widgets/SearchWidget";
import RecentPostWidget from "../widgets/RecentPostWidget";
import CategoriesWidget from "../widgets/CategoriesWidget";
import TagsWidget from "../widgets/TagsWidget";
import GalleryWidget from "../widgets/GalleryWidget";
import SocialWidget from "../widgets/SocialWidget";
import BlogPageData from "@/jsonData/blog/BlogPageData.json";
import SingleBlogPost from "./SingleBlogPost";
import Image from "next/image";

const BlogPageContent = () => {
  const [isOpen, setOpen] = useState(false);

  return (
    <>
      <div className="blog-area">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 te-blog-post">
              {BlogPageData.map((post) => (
                <article className="te-post-item format-image" key={post.id}>
                  <div className="te-post-thumbnail">
                    <Link href={`/blog-details/${post.id}`}>
                      <Image
                        src={`/images/blog/${post.thumbFull}`}
                        alt="Blog Image"
                        width={850}
                        height={390}
                      />
                    </Link>
                  </div>
                  <SingleBlogPost post={post} />
                </article>
              ))}
             
            </div>
            <div className="col-lg-4 order-1 order-lg-2">
              <div className="sidebar">
                <SearchWidget />
                <RecentPostWidget />
                {/* <CategoriesWidget /> */}
                {/* <TagsWidget />
                <GalleryWidget />
                <SocialWidget /> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogPageContent;
