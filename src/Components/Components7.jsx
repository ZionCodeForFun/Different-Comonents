import React from "react";

import { GiConfirmed } from "react-icons/gi";
import styled from "styled-components";

const Pic = () => {
  return (
    <Pic_holder>
      <section>
        <article>
          <button>Pricing</button>
          <div className="cont_hold">
            <h1>
              Our pricing is clear
              <br /> and transperant
            </h1>
            <p>
              No hidden fees, No surprise-just be honest
              <br /> pricing built to scale with your business{" "}
            </p>
          </div>
          <div className="input_container">
            <div className="cont1" style={{ background: "#FAF9F6" }}>
              <div className="cont-hold">
                <h2>Starter</h2>
                <div className="dollar">
                  <span>$32</span>
                  <div className="part">
                    <p>/ Month</p>
                  </div>
                </div>
                <p>
                  for most business that want to
                  <br /> optimize web queries
                </p>
                <div class="column">
                  <ul>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                  </ul>
                </div>
                <button style={{ background: "black" }}>TRY FOR FREE</button>
              </div>
            </div>
            <div className="cont1" style={{ background: "#3452FF" }}>
              <div className="cont-hold">
                <h2>Pro</h2>
                <div className="dollar">
                  <span>$32</span>
                  <div className="part">
                    <p>/ Month</p>
                  </div>
                </div>
                <p>
                  for most business that want to
                  <br /> optimize web queries
                </p>
                <div class="column">
                  <ul>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                  </ul>
                </div>
                <button style={{ background: "white", color: "black" }}>
                  TRY FOR FREE
                </button>
              </div>
            </div>
            <div className="cont1" style={{ background: "#FAF9F6" }}>
              <div className="cont-hold">
                <h2>Advanced</h2>
                <div className="dollar">
                  <span>$32</span>
                  <div className="part">
                    <p>/ Month</p>
                  </div>
                </div>
                <p>
                  for most business that want to
                  <br /> optimize web queries
                </p>
                <div class="column">
                  <ul>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                  </ul>
                </div>
                <button style={{ background: "black" }}>TRY FOR FREE</button>
              </div>
            </div>
          </div>
        </article>
      </section>
    </Pic_holder>
  );
};

export default Pic;

export const Pic_holder = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  section {
    width: 80%;
    height: 90%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  article {
    padding: 1rem;
    width: 90%;
    height: 90%;

    button {
      padding: 0.4rem;
      width: 8%;

      background-color: white;
      border-radius: 3rem;
    }
    .cont_hold {
      display: flex;
      width: 100%;
      height: 20%;
      align-items: center;
      justify-content: space-between;
      h1 {
        color: #03006f;
        font-size: 3rem;
      }
      p {
        color: #a1a1a1;
      }
    }
    .input_container {
      width: 100%;
      height: 80%;
      display: flex;
      gap: 1rem;
      align-items: center;
      justify-content: center;

      .column {
        width: 100%;
        display: flex;
        justify-content: flex-start;
        align-items: flex-start;
        flex-direction: column;

        ul {
          display: flex;
          flex-direction: column;
          padding-left: 0;
          margin: 0;
          width: 100%;
        }

        li {
          list-style: none;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #adabab;
          font-size: 1.3rem;
          font-weight: 400;
        }
      }
    }

    .cont1 {
      width: 24%;
      height: 69%;
      display: flex;
      border-radius: 1.3rem;
      padding: 1rem;
      justify-content: center;
      align-items: center;
      background: #ede1ff;
      box-shadow: rgba(100, 100, 111, 0.2) 0px 7px 29px 0px;
    }

    .cont-hold {
      width: 100%;
      height: 100%;
      display: flex;
      gap: 0.5rem;
      flex-direction: column;
      align-items: start;
      justify-content: center;
      p {
        font-size: 1.2rem;
        margin: 0;
      }
    }

    .cont-hold h2 {
      font-weight: 200;
      margin: 0;
    }

    .cont-hold button {
      width: 90%;
      height: 19%;
      border-radius: 33px;
      border: none;
      font-weight: 200;
      font-size: 1rem;
      color: white;
      cursor: pointer;
    }

    .dollar {
      display: flex;
      gap: 0.5rem;
      p {
        font-size: 1rem;

        margin-top: 1rem;
      }
    }

    .dollar span {
      font-weight: 600;
      font-size: 2.5rem;
    }
  }
`;
