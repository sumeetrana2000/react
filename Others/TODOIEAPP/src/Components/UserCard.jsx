import React from "react";

const randomUserInfo = (props) => {
  // console.log(props.data);
  return (
    <div className="user-box">
      <img className="user-img" src={props.data.picture.large} width="150" />
      <h2>{props.data.name.first}</h2>
      <p>
        {props.data.location.city}, {props.data.location.state}
      </p>
    </div>
  );
};

export default randomUserInfo;
