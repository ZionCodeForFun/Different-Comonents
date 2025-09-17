import React from "react";
import styled from "styled-components";
import Pictureone from "./../assets/drop.png";
import Picturetwo from "./../assets/drop2.png";
import Picturethree from "./../assets/drop3.png";
import Picturefour from "./../assets/drop4.png";

const Components6 = () => {
  return (
    <Holder>
      <article className="pic_wrapper">
        <div className="data">
          <button>Our Service</button>
          <h1>
            Our Marketing <br />
            Solution
          </h1>
          <p>
            We deliver tailored marketing solution designed to
            <br /> scale your brand and drive measurable result
            <h4>Read More</h4>
          </p>
        </div>
        <div className="data_two">
          <div className="mic">
            <img src={Picturetwo} />
            <h2> Brand Consulting</h2>
          </div>
          <p>
            We shape your brand's voice vision using insights, creativity and
            market understanding.
          </p>
          <div className="mic">
            <img src={Picturethree} />
            <h2>Performance Marketing</h2>
          </div>

          <p>
            ROI-focused campaigns designed to maximize conversion and drive
            measurable business growth
          </p>
          <div className="mic">
            <img src={Picturefour} />
            <h2>Content Marketing</h2>
          </div>
          <p>
            Content that not only engage but also builds brands loyalty and
            foster long-term relationship with your audience
          </p>
          <div className="mic">
            <img src={Pictureone} />
            <h2>Campaign Development</h2>
          </div>
          <p>
            Our integrated campaigns are strategicaly designed to drive
            meaningfully engagement and achieved tangible outcome.
          </p>
        </div>
      </article>
    </Holder>
  );
};

export default Components6;
const Holder = styled.div`
  height: 100vh;
  width: 100%;
  /* background: yellow; */
  display: flex;
  justify-content: center;
  align-items: center;

  .pic_wrapper {
    height: 90%;
    width: 80%;
    /* background: blue; */
    display: flex;
    justify-content: center;

    .data {
      width: 50%;
      height: 100%;
      display: flex;
      justify-content: center;
      flex-direction: column;
      /* margin-left: 2rem; */
      button {
        width: 20%;
        padding: 0.3rem;
        border-radius: 2.2rem;
        background: white;
      }
      h1 {
        font-size: 3rem;
        color: #03006f;
        font-weight: bolder;
      }
      p {
        font-size: 1.2rem;
        color: #a1a1a1;
      }
      h4 {
        width: 20%;
        background: #3452ff;
        padding: 1rem;
        color: white;
        font-weight: lighter;
        border-radius: 2rem;
      }
    }
    .data_two {
      width: 50%;
      height: 100%;
      display: flex;
      justify-content: center;
      flex-direction: column;
      /* background: green; */
      h2 {
        font-size: 1.5rem;
        font-weight: bold;
      }
      p {
        color: #a1a1a1;
        font-size: 1rem;
        font-weight: lighter;
      }
      .mic {
        display: flex;
        height: 5%;
        align-items: center;
        gap: 0.5rem;
      }
    }
  }
`;
