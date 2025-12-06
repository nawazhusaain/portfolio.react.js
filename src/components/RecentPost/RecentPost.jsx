import React from "react";
import "./RecentPost.css";

function RecentPost() {
  return (
    <section className="recent-post">
      <div className="recent-header">
        <h4 className="recent-title">Recent Posts</h4>
        <a href="#" className="view-all">
          View all
        </a>
      </div>
      <div className="post-card-container">
        <div className="post-card">
          <h3 className="post-title">
            Completed Hot Wheels E-Commerce Frontend
          </h3>
          <div className="post-meta">20 February 2025 | Frontend Project </div>
          <p className="post-description">
            Finished building an e-commerce frontend with product listing,
            filters, and a modern UI using React,CSS and Javascript.
          </p>
        </div>
        <div className="post-card">
          <h3 className="post-title">
            Built a React Portfolio using Figma Design
          </h3>
          <div className="post-meta">28 October 2024 | React.js </div>
          <p className="post-description">
            Created my personal portfolio by converting a Figma UI into a fully
            responsive React website using components and clean styling.
          </p>
        </div>
      </div>
    </section>
  );
}

export default RecentPost;
