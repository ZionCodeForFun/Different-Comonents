import React from "react";
import styled from "styled-components";
import Button from "./Button";
import img5 from "../assets/img5.jpg";
import logo from "../assets/triboe-logo.jpg";
import { FaFacebookSquare } from "react-icons/fa";
import { FaSquareXTwitter, FaLinkedin } from "react-icons/fa6";
import { RiInstagramFill } from "react-icons/ri";
const Components2 = () => {
  return (
    <Container>
      <article>
        <footer className="footer_top">
          <div className="top_left">
            <Button text="Demo" className="demo_btn" />
            <h1>Request a demo</h1>
            <div className="input_holder">
              <input type="text" placeholder="Enter your email" />
              <Button text="Get Started" className="get_btn" />
            </div>
          </div>
          <div className="top_right">
            <img src={img5} alt="" />
          </div>
        </footer>
        <footer className="footer_down">
          <div className="down_left">
            <img src={logo} alt="" />
            <p>
              Unlock performance with data-driven campaigns, creative
              storytelling, and impactful branding
            </p>
            <div className="icon_holder">
              <i>
                <FaSquareXTwitter />
              </i>
              <i>
                <FaFacebookSquare />
              </i>
              <i>
                <RiInstagramFill />
              </i>
              <i>
                <FaLinkedin />
              </i>
            </div>
          </div>
          <div className="down_right">
            <ul>
              <h4>Explore</h4>
              <li>What We Offer</li>
              <li>Case Studies</li>
              <li>Blog & Insights</li>
              <li>Resources</li>
              <li>FAQs</li>
            </ul>
            <ul>
              <h3>Company</h3>
              <li>Home</li>
              <li>About</li>
              <li>Service</li>
              <li>Testimonials</li>
              <li>Pricing</li>
              <li>Career</li>
            </ul>
            <ul>
              <h3>Legal Links</h3>
              <li>Privacy Policy</li>
              <li>Cookie Policy</li>
              <li>Disclaimer</li>
              <li>Copyright</li>
            </ul>
          </div>
        </footer>
        <div className="reserve">
          <p>©Triloe Inc. All Rights Reserve.</p>
        </div>
      </article>
    </Container>
  );
};

export default Components2;

const Container = styled.div`
  max-width: 100%;
  height: 100vh;
  background-color: #303030;
  display: flex;
  justify-content: center;
  align-items: center;
  @media only screen and (min-width: 320px) and (max-width: 768px) {
    width: 100%;
    height: 100%;
    background-color: #f7f7f7;
  }

  article {
    width: 80%;
    height: 90%;
    background-color: #f7f7f7;
    display: flex;
    flex-direction: column;
    border-radius: 1rem;
    justify-content: center;

    gap: 2rem;
    @media only screen and (min-width: 320px) and (max-width: 768px) {
      width: 100%;
      height: 100%;
      margin-top: 2rem;
    }

    .footer_top {
      width: 100%;
      height: 32%;
      display: flex;
      justify-content: center;
      align-items: center;
      @media only screen and (min-width: 320px) and (max-width: 768px) {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        gap: 2rem;
      }
      .top_left {
        width: 40%;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 0.5rem;
        @media only screen and (min-width: 320px) and (max-width: 768px) {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
        }
        .demo_btn {
          padding: 0.5rem 0.9rem;
          border-radius: 2rem;
          border: none;
          color: #a1a1a1;
          cursor: pointer;
          background-color: transparent;
          box-shadow: rgba(0, 0, 0, 0.16) 0px 1px 4px;
        }
        .input_holder {
          display: flex;
          height: 2rem;
          position: relative;
          input {
            height: 100%;
            width: max-content;
            border-radius: 2rem;
            padding-left: 1.5rem;
            border: 0.1rem solid #e7e7eb;
          }
          .get_btn {
            border: none;
            position: absolute;
            left: 40%;
            border-radius: 2rem;
            color: white;
            padding: 0.5rem;
            font-size: 0.9rem;
            text-align: center;
            cursor: pointer;
            background-color: #3552ff;
          }
        }
      }
      .top_right {
        width: 40%;
        height: 100%;
        background-color: #619b15;
        @media only screen and (min-width: 320px) and (max-width: 768px) {
          width: 90%;
          height: 100%;
        }
        img {
          width: 100%;
          height: 100%;
        }
      }
    }
    .footer_down {
      width: 100%;
      height: 40%;
    }
    .reserve {
      width: 100%;
      height: 10%;
      color: #303030;
      display: flex;
      justify-content: center;
    }
    .footer_down {
      width: 100%;
      height: 32%;
      display: flex;
      justify-content: center;
      @media only screen and (min-width: 320px) and (max-width: 768px) {
        width: 100%;
        height: 100%;

        flex-direction: column;
        padding-left: 2rem;
      }
      .down_left {
        width: 40%;
        height: 100%;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        @media only screen and (min-width: 320px) and (max-width: 768px) {
          width: 100%;
          height: 100%;
        }
        img {
          width: 30%;
          height: 25%;
        }
        p {
          width: 80%;
          color: #a1a1a1;
        }
        .icon_holder {
          display: flex;
          gap: 1rem;
          i {
            padding: 1rem;
            border-radius: 3rem;
            box-shadow: rgba(0, 0, 0, 0.1) 0px 1px 3px 0px,
              rgba(0, 0, 0, 0.06) 0px 1px 2px 0px;
            font-size: 1rem;
            cursor: pointer;
          }
        }
      }
      .down_right {
        width: 40%;
        height: 100%;
        display: flex;
        gap: 2rem;
        @media only screen and (min-width: 320px) and (max-width: 768px) {
          width: 100%;
          height: 100%;

          flex-direction: column;
        }
        ul {
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
          h1 {
            color: #333333;
          }
          li {
            list-style: none;
            cursor: pointer;
            color: #afafaf;
          }
        }
      }
    }
  }
`;
