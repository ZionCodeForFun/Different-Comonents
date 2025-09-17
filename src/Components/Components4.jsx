import React from "react";
import styled from "styled-components";
import Button from "./Button";
import logo from "../assets/triboe-logo.jpg";
import img8 from "../assets/img8.jpg";
import { MdOutlineArrowCircleRight } from "react-icons/md";
import { GoDotFill } from "react-icons/go";
const Components4 = () => {
  return (
    <Container>
      <article>
        <header>
          <img src={logo} alt="" />
          <ul>
            <Button text="Home" icon={<GoDotFill className="icon" />} />
            <li>About</li>
            <li>Service</li>
            <li>Testimonial</li>
            <li>Pricing</li>
            <li>Career</li>
          </ul>
          <Button
            text="Contact Us"
            icon={<MdOutlineArrowCircleRight className="icon" />}
          />
        </header>
        <div className="hero_section">
          <div className="hero_left">
            <Button text="Smart Marketing" className="smart_btn" />
            <h1>Fuel Your Growth With Bold Marketing</h1>
            <p>
              Unlock performance with data-driven campaigns, creative
              storytelling, and impactful branding
            </p>
            <Button
              className="get_btn"
              text="Get Started Free"
              icon={<MdOutlineArrowCircleRight className="icon" />}
            />
          </div>
          <div className="hero_right">
            <img src={img8} alt="" />
          </div>
        </div>
      </article>
    </Container>
  );
};

export default Components4;

const Container = styled.div`
  max-width: 100%;
  height: 100vh;
  background-color: #3452ff;
  display: flex;
  justify-content: center;
  align-items: center;
  @media only screen and (min-width: 320px) and (max-width: 768px) {
    width: 100%;
    height: 100%;
    background-color: #f7f7f7;
  }
  article {
    width: 90%;
    height: 90%;
    background-color: #f7f7f7;
    display: flex;
    flex-direction: column;
    gap: 2rem;
    justify-content: center;
    border-radius: 2rem;
    @media only screen and (min-width: 320px) and (max-width: 768px) {
      width: 100%;
    }
    header {
      width: 100%;
      height: 4rem;

      display: flex;
      justify-content: space-around;
      align-items: center;
      @media only screen and (min-width: 320px) and (max-width: 768px) {
        width: 100%;
        height: 100%;
        ul li {
          display: none;
        }
      }
      img {
      }
      ul {
        display: flex;
        gap: 2rem;
        align-items: center;

        li {
          list-style: none;
          color: #a1a1a1;
        }
      }
      button {
        padding: 0.5rem 0.9rem;
        border-radius: 2rem;
        display: flex;
        gap: 0.5rem;
        border: none;
        background-color: #3452ff;
        color: white;
        cursor: pointer;

        .icon {
          font-size: 1rem;
        }
      }
    }
    .hero_section {
      width: 100%;
      height: 70vh;
      display: flex;
      justify-content: center;
      border-radius: 2rem;
      @media only screen and (min-width: 320px) and (max-width: 768px) {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      .hero_left {
        width: 48%;
        height: 100%;
        display: flex;
        flex-direction: column;

        gap: 2rem;
        padding: 2rem;
        @media only screen and (min-width: 320px) and (max-width: 768px) {
          width: 100%;
          height: 100%;
          text-align: center;
          display: flex;
          align-items: center;
        }
        .smart_btn {
          padding: 0.5rem 0.9rem;
          border-radius: 2rem;
          display: flex;
          gap: 0.5rem;
          border: none;
          cursor: pointer;

          background-color: transparent;
          color: #a1a1a1;
          box-shadow: rgba(9, 30, 66, 0.25) 0px 1px 1px,
            rgba(9, 30, 66, 0.13) 0px 0px 1px 1px;
        }
        h1 {
          width: 70%;
          font-size: 3rem;
          color: #020065;
        }
        p {
          color: #a1a1a1;
          width: 70%;
        }
        .get_btn {
          padding: 0.5rem 0.9rem;
          border-radius: 2rem;
          display: flex;
          gap: 0.5rem;
          border: none;
          background-color: #3452ff;
          color: white;
          cursor: pointer;

          .icon {
            font-size: 1rem;
          }
        }
      }
      .hero_right {
        width: 48%;
        height: 100%;
        display: flex;

        padding: 2rem;
        @media only screen and (min-width: 320px) and (max-width: 768px) {
          width: 100%;
          height: 100%;
          display: flex;
          justify-content: center;
        }

        img {
          width: 100%;
          height: 100%;
        }
      }
    }
  }
`;
