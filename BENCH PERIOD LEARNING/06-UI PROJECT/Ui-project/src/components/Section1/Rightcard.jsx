import React from "react";
import RightCardContent from "./RIghtCardContent";

const Rightcard = (props) => {
  console.log(props.color);
  return (
    <div className="h-full w-60 overflow-hidden shrink-0 relative rounded-4xl">
      <img className="h-full w-full object-cover" src={props.img} alt="" />
      <RightCardContent tag={props.tag} id={props.id} color={props.color} />
    </div>
  );
};

export default Rightcard;
