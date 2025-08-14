"use client";
import React, { useEffect, useState } from 'react';
import SingleBlogV1 from './SingleBlogV1';
import BlogV1Data from '@/jsonData/blog/BlogV1Data.json';

const BlogV1 = () => {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) return null;

    return (
        <>
            <div className="latest-posts-area style-1">
                <div className="circle-drop-shadow"></div>
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="te-section-title justify-content-center text-center">
                                <div className="te-section-content">
                                    <div className="short-title-wrapper">
                                        <span className="short-title">OUR LATEST BLOG</span>
                                    </div>
                                    <h2 className="title">Technology that inspires us <br /> Technology for all</h2>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-12">
                            <div className="latest-post-card-wrapper">
                                {BlogV1Data.slice(0, 4).map((item, index) => (
                                    <SingleBlogV1 key={item.id} item={item} index={index} />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default BlogV1;