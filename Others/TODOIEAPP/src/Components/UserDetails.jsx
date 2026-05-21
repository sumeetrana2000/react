import React from "react";

const UserDetail = (props) => {
  //   console.log(props.data);
  return (
    <div className="user-details">
      <h4>{props.userId}</h4>
      <p>{props.title}</p>
      <p>{props.completed.toString()}</p>
    </div>
  );
};

export default UserDetail;
