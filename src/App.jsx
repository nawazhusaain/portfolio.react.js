import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header.jsx";
import RecentPost from "./components/RecentPost/RecentPost.jsx";
import FeaturedWorks from "./components/FeaturedWorks/FeaturedWorks.jsx";
import Footer from "./components/Footer/Footer.jsx";
import Hero from "./components/Body/Hero.jsx";
import Blog from "./pages/components/blog.jsx";
import Work from "./pages/components/Work.jsx";
import Contact from "./pages/components/Contact.jsx";

const App = () => {
  return (
    <div className="App">
      <Router>
        <Header />
        <Routes>
          <Route
            path="/"
            element={
              <div>
                <Hero />
                <RecentPost />
                <FeaturedWorks />
              </div>
            }
          />
          <Route path="/blog" element={<Blog />} />
          <Route path="/work" element={<Work />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
};

export default App;
