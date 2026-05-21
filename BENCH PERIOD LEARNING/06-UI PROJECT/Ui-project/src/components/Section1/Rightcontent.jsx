import React from "react";
import Rightcard from "./Rightcard";

const Rightcontent = (props) => {
  return (
    <div
      id="right"
      className="h-full p-6 flex rounded-4xl flex-nowrap overflow-x-auto gap-6 w-2/3 "
    >
      {props.users.map(function (elem, idx) {
        return (
          <Rightcard
            img={elem.img}
            intro={elem.intro}
            tag={elem.tag}
            id={idx}
            color={elem.color}
          />
        );
      })}
    </div>
  );
};

export default Rightcontent;
