import React from "react";
import Button from "./Button";
import img6 from "../assets/img6.jpg";
import img7 from "../assets/img7.jpg";
import img2 from "../assets/img2.jpg";
import img1 from "../assets/img1.jpg";
import { MdOutlineArrowCircleRight } from "react-icons/md";
import { CiClock2 } from "react-icons/ci";

import { IoMdArrowBack, IoMdArrowForward } from "react-icons/io";
import { Container } from "./Components3Style";
const Components3 = () => {
  return (
    <Container>
      <article>
        <div className="review">
          <div className="top_left">
            <Button text="Our Blogs" className="blog_btn" />
            <h1>Read Articles</h1>
            <p>Explore quick tips and insights to boots your marketing game</p>
          </div>
          <div className="top_right">
            <i className="arrow1">
              <IoMdArrowBack />
            </i>

            <i className="arrow2">
              <IoMdArrowForward />
            </i>
          </div>
        </div>
        <div className="card_holder">
          <div className="card_left">
            <img src={img6} alt="" />
            <div className="left_profile_holder">
              <div className="card_profile">
                <img src={img2} alt="" />
                <div className="name-details">
                  <h3>Lille Parker</h3>
                  <p>Ui/Ux Designer</p>
                </div>
              </div>
              <div className="time">
                <CiClock2 />
                <p>10 min read</p>
              </div>
            </div>
            <hr />
            <div className="h4-p">
              <h4>Create Impact With Bold Visual Storytelling.</h4>
              <p>
                Learn how to craft messages that drives action and deliver
                results
              </p>
            </div>
          </div>
          <div className="card_right">
            <img src={img7} alt="" />
            <div className="right_profile_holder">
              <div className="card_right_profile">
                <img src={img1} alt="" />
                <div className="name-details">
                  <h3>Elena Rose</h3>
                  <p>Director</p>
                </div>
              </div>
              <div className="time">
                <CiClock2 />
                <p>2 min read</p>
              </div>
            </div>
            <hr />
            <div className="h4-p">
              <h4>Blend Emotion In Design.</h4>
              <p>Explore the power of human emotion.</p>
            </div>
          </div>
        </div>
        <div className="all_review_btn">
          <Button
            text="Read More"
            icon={<MdOutlineArrowCircleRight className="icon" />}
          />
        </div>
      </article>
    </Container>
  );
};

export default Components3;
