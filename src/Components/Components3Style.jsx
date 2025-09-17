import styled from "styled-components";
export const Container = styled.div`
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
    width: 90%;
    height: 90%;
    display: flex;
    flex-direction: column;
    border-radius: 2rem;
    background-color: #f7f7f7;
    padding-top: 1rem;
    @media only screen and (min-width: 320px) and (max-width: 768px) {
      width: 100%;
      height: 100%;
    }
    .review {
      display: flex;
      height: 20vh;
      width: 100%;
      justify-content: center;
      @media only screen and (min-width: 320px) and (max-width: 768px) {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      .top_left {
        width: 70%;
        height: 100%;
        display: flex;
        flex-direction: column;
        gap: 0.3rem;
        @media only screen and (min-width: 320px) and (max-width: 768px) {
          width: 100%;
          height: 100%;
          margin-left: 3rem;

          p {
            line-height: 1.5rem;
          }
        }
        .blog_btn {
          padding: 0.5rem 0.9rem;
          border-radius: 2rem;
          border: none;
          color: #a1a1a1;
          cursor: pointer;
          background-color: transparent;
          box-shadow: rgba(0, 0, 0, 0.16) 0px 1px 4px;
        }
        h1 {
          color: #212053;
          font-size: 3rem;
        }
        p {
          width: 40%;
          font-size: 1rem;
        }
      }
      .top_right {
        width: 20%;
        height: 100%;

        display: flex;
        justify-content: center;
        align-items: center;
        @media only screen and (min-width: 320px) and (max-width: 768px) {
          width: 100%;
          height: 100%;
          display: flex;
        }
        gap: 1rem;
        .arrow1 {
          padding: 1rem;
          background-color: #f7f7f7;
          border-radius: 3rem;
          box-shadow: rgba(67, 71, 85, 0.27) 0px 0px 0.25em,
            rgba(90, 125, 188, 0.05) 0px 0.25em 1em;
          cursor: pointer;
        }
        .arrow2 {
          cursor: pointer;
          background-color: #3552ff;
          padding: 1rem;
          border-radius: 3rem;
          font-size: larger;
          color: white;
        }
      }
    }
    .card_holder {
      display: flex;
      width: 100%;
      justify-content: center;
      height: 60%;
      margin-top: 1rem;
      gap: 1rem;
      @media only screen and (min-width: 320px) and (max-width: 768px) {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      img {
        width: 100%;
        height: 60%;
      }
      .card_left {
        width: 60%;
        height: 100%;
        box-shadow: rgba(67, 71, 85, 0.27) 0px 0px 0.25em,
          rgba(90, 125, 188, 0.05) 0px 0.25em 1em;
        display: flex;
        flex-direction: column;
        border-radius: 2rem;
        padding: 1rem;
        @media only screen and (min-width: 320px) and (max-width: 768px) {
          width: 100%;
          height: 100%;
        }
        .left_profile_holder {
          display: flex;
          width: 100%;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
          .card_profile {
            display: flex;
            width: 50%;
            gap: 1rem;
            align-items: center;
            img {
              width: 16%;
              height: 90%;

              border-radius: 50px;
            }
            .name-details {
              h3 {
                color: #333333;
              }
              p {
                color: #a1a1a1;
              }
            }
          }
          .time {
            display: flex;
            gap: 1rem;
            p {
              color: #a1a1a1;
            }
          }
        }
        .h4-p {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-top: 0.5rem;
          p {
            color: #a1a1a1;
          }
        }
      }
      .card_right {
        width: 30%;
        height: 100%;
        box-shadow: rgba(67, 71, 85, 0.27) 0px 0px 0.25em,
          rgba(90, 125, 188, 0.05) 0px 0.25em 1em;
        display: flex;
        flex-direction: column;
        border-radius: 2rem;
        padding: 1rem;
        @media only screen and (min-width: 320px) and (max-width: 768px) {
          width: 100%;
          height: 100%;
        }
        .right_profile_holder {
          display: flex;
          width: 100%;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
          .card_right_profile {
            display: flex;
            max-width: 50%;
            gap: 1rem;

            align-items: center;
            img {
              width: 30%;
              height: 90%;

              border-radius: 50px;
            }
            .name-details {
              h3 {
                color: #333333;
              }
              p {
                color: #a1a1a1;
              }
            }
          }
          .time {
            display: flex;
            width: 30%;
            gap: 0.5rem;

            p {
              color: #a1a1a1;
            }
          }
        }
        .h4-p {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-top: 0.5rem;
          p {
            color: #a1a1a1;
          }
        }
      }
    }
    .all_review_btn {
      width: 100%;
      height: 10%;

      display: flex;
      justify-content: center;
      margin-top: 1rem;

      button {
        padding: 0.7rem 1rem;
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
  }
`;
