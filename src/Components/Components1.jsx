import React from "react";
import styled from "styled-components";
import Button from "./Button";
import { AiFillInstagram } from "react-icons/ai";
import { FaLinkedin } from "react-icons/fa";
import img4 from "../assets/img4.jpg";
import img3 from "../assets/img3.jpg";
import img2 from "../assets/img2.jpg";
import img1 from "../assets/img1.jpg";
import { MdOutlineArrowCircleRight } from "react-icons/md";

const Components1 = () => {
  const cardObj = [
    {
      id: 1,
      image: img4,
      name: "Daniel Whitken",
      post: "CEO",
      about:
        " Daniel is the creative force behind powerful purpose-driven branding strategies, that elevate businesses.",
      social: <AiFillInstagram />,
      social2: <FaLinkedin />,
    },
    {
      id: 2,
      image: img2,
      name: "Micheal Kyan",
      post: "CFO",
      about:
        "Micheal excels at orchestrating strategic marketing campaigns that drives brand recognition and tangible business growth.",
      social: <AiFillInstagram />,
      social2: <FaLinkedin />,
    },
    {
      id: 3,
      image: img3,
      name: "Laura Stein",
      post: "UI/UX Designer",
      about:
        "Laura Stein specializes in designing intuitive, elegant journeys that delight users and fultill business objectives.",
      social: <AiFillInstagram />,
      social2: <FaLinkedin />,
    },
    {
      id: 4,
      image: img1,
      name: "Mikan Tenre",
      post: "Manager",
      about:
        "Mikan Tenre specializes in designing intuitive,elegant journeys that delight users and fultill business objectives.",
      social: <AiFillInstagram />,
      social2: <FaLinkedin />,
    },
  ];
  return (
    <Container>
      <article>
        <div className="hero_section">
          <Button text="Our Team" />
          <h1>Meet the Creators</h1>
          <p>
            Our team seamlessly blends strategy, design, expertise, and passion
            to create powerful, lasting impact.
          </p>
        </div>
        <div className="Card_section">
          {cardObj.map((card) => (
            <div className="card" key={card.id}>
              <img src={card.image} alt="" />
              <div className="card_right_contents">
                <h1>{card.name}</h1>
                <span>{card.post}</span>
                <p>{card.about} </p>
                <div className="icon_holder">
                  <i>{card.social}</i>
                  <i>{card.social2}</i>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Button
          text="View All"
          icon={<MdOutlineArrowCircleRight className="icon" />}
        />
      </article>
    </Container>
  );
};

export default Components1;

const Container = styled.div`
  max-width: 100%;
  height: 100%;
  background-color: #313131;
  display: flex;
  justify-content: center;
  @media only screen and (min-width: 320px) and (max-width: 768px) {
    width: 100%;
    height: 100%;
    background-color: white;
  }
  article {
    width: 90%;
    height: 100%;
    background-color: white;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 1rem;
    gap: 2rem;

    .hero_section {
      width: 100%;
      height: 20vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 1rem;
      @media only screen and (max-width: 970px) {
        max-width: 100%;
        height: max-content;
        h1 {
          font-size: 1rem;
        }
      }

      button {
        padding: 0.5rem;
        border-radius: 1rem;
        border: none;
        color: #5a5a58;
        background-color: white;
        box-shadow: rgba(0, 0, 0, 0.02) 0px 1px 3px 0px,
          rgba(27, 31, 35, 0.15) 0px 0px 0px 1px;
      }
      h1 {
        font-size: 2.5rem;
        color: #04025d;
      }
      p {
        width: 46%;
        color: #b9b9b8;
      }
    }
    .Card_section {
      width: 100%;
      height: 60vh;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 1rem;
      background-color: white;
      @media only screen and (max-width: 970px) {
        max-width: 100%;
        height: max-content;
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      .card {
        max-width: 40%;
        height: 30vh;
        display: flex;
        background-color: white;
        border-radius: 2rem;
        justify-content: center;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;

        img {
          width: 40%;
          min-height: fit-content;
          height: max-content;
        }
        .card_right_contents {
          height: max-content;
          display: flex;
          width: 100%;
          flex-direction: column;
          gap: 0.2rem;
          justify-content: center;

          h1 {
            font-size: 1.5rem;
            color: #141414;
            height: 22%;
          }
          span {
            color: gold;
            height: 15%;
          }
          p {
            color: #b9b9b8;
            height: 30%;
          }
          .icon_holder {
            display: flex;
            height: 10%;
            gap: 0.5rem;

            i {
              font-size: 1rem;
            }
          }
        }
        @media only screen and (max-width: 970px) {
          height: max-content;
          width: 100%;
          display: flex;
          flex-direction: column;
          .card_right_contents {
            width: 100%;
            h1 {
              font-size: smaller;
            }
            p {
              font-size: smaller;
            }
          }
        }
        @media only screen and (max-width: 480px) {
          height: max-content;
          max-width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;

          .card_right_contents {
            width: 100%;
            h1 {
              font-size: smaller;
            }
            p {
              font-size: smaller;
            }
          }
        }
      }
    }
    button {
      padding: 0.7rem;
      border-radius: 2rem;
      display: flex;
      gap: 0.5rem;
      border: none;
      background-color: #3452ff;
      color: white;

      .icon {
        font-size: 1rem;
      }
    }
  }
`;
