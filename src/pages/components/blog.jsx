import React from "react";
import "./blog.css";

const Blog = () => {
  return (
    <div>
      <main className="page">
        <section className="page-heading">
          <h1>Blog</h1>
        </section>

        <section className="blog-list">
          {Array(4)
            .fill(0)
            .map((_, i) => (
              <article className="blog-item" key={i}>
                <h2 className="blog-title">UI Interactions of the week</h2>
                <p className="blog-meta">12 Feb 2019 | Express, Handlebars</p>
                <p className="blog-text">
                  Amet minim mollit non deserunt ullamco est sit aliqua dolor do
                  amet sint. Velit officia consequat duis enim velit mollit.
                  Exercitation veniam consequat sunt nostrud amet.
                </p>
              </article>
            ))}
        </section>
      </main>
    </div>
  );
};

export default Blog;
