import React from "react";
import styled from "styled-components";
import img9 from "../assets/img9.jpg";
import Button from "./Button";
import { MdOutlineArrowCircleRight } from "react-icons/md";
const Components5 = () => {
  return (
    <Container>
      <article>
        <div className="left">
          <img src={img9} alt="" />
        </div>
        <div className="right">
          <div className="hero_left">
            <Button text="Creative Growth" className="smart_btn" />
            <h1> Marketing That Moves Brand Forward</h1>
            <p>
              Unlock performance with data-driven campaigns, creative
              storytelling, and impactful branding
            </p>
            <Button
              className="get_btn"
              text="Read More"
              icon={<MdOutlineArrowCircleRight className="icon" />}
            />
          </div>
        </div>
      </article>
    </Container>
  );
};

export default Components5;

const Container = styled.div`
  max-width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  background-color: #242323;
  align-items: center;

  @media only screen and (min-width: 320px) and (max-width: 768px) {
    width: 100%;
    height: 100%;
    background-color: #f7f7f7;
  }
  article {
    width: 90%;
    height: 75%;
    display: flex;
    justify-content: center;
    background-color: #f7f7f7;
    align-items: center;
    border-radius: 2rem;

    @media only screen and (min-width: 320px) and (max-width: 768px) {
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .left {
      width: 50%;

      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;

      @media only screen and (min-width: 320px) and (max-width: 768px) {
        width: 100%;
        display: flex;
        img {
          width: 100%;
          height: 100%;
        }
      }

      img {
        width: 80%;
        height: 90%;
      }
    }
    .right {
      width: 50%;

      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;

      @media only screen and (min-width: 320px) and (max-width: 768px) {
        width: 100%;
      }
      .hero_left {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;

        gap: 1.5rem;
        padding: 2rem;
        @media only screen and (min-width: 320px) and (max-width: 768px) {
          width: 100%;
          display: flex;
          align-items: center;
          text-align: center;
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
          font-size: 3rem;
          color: #020065;
          width: 70%;
        }
        p {
          color: #a1a1a1;
          width: 70%;
        }
        .get_btn {
          padding: 0.9rem 2rem;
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
    }
  }
`;
