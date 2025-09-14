import React from "react";

const Button = (props) => {
  return (
    <div>
      <button className={props.className}>
        {props.text}
        {props.icon}
      </button>
    </div>
  );
};

export default Button;
