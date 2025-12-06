import React from "react";
import "./work.css";
const works = [
  {
    title: "Designing Dashboards",
    year: "2020",
    tag: "Dashboard",
    img: "", // placeholder image
  },
  {
    title: "Vibrant Portraits of 2020",
    year: "2018",
    tag: "Illustration",
    img: "", // placeholder image
  },
  {
    title: "36 Days of Malayalam type",
    year: "2018",
    tag: "Typography",
    img: "", // placeholder image
  },
  {
    title: "Components",
    year: "2018",
    tag: "Components, Design",
    img: "", // placeholder image
  },
];

const Work = () => {
  return (
    <div>
      <main className="page">
        <section className="page-heading">
          <h1>Work</h1>
        </section>

        <section className="work-list">
          {works.map((work) => (
            <article className="work-item" key={work.title}>
              <img src={work.img} alt={work.title} className="work-image" />
              <div className="work-content">
                <h2 className="work-title">{work.title}</h2>
                <div className="work-meta">
                  <span className="work-year">{work.year}</span>
                  <span className="work-tag">{work.tag}</span>
                </div>
                <p className="work-text">
                  Amet minim mollit non deserunt ullamco est sit aliqua dolor do
                  amet sint. Velit officia consequat duis enim velit mollit.
                  Exercitation veniam consequat sunt nostrud amet.
                </p>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
};

export default Work;
