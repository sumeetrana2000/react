import React from "react";

const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full p-6 flex flex-col justify-between">
      <h2 className="bg-white text-base font-semibold rounded-full h-10 w-10 flex justify-center items-center">
        {props.id + 1}
      </h2>
      <div>
        <p className="text-base text-shadow-2xs leading-relaxed text-white mb-10">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Molestiae
          quaerat soluta, debitis iure impedit voluptates!
        </p>
        <div className="flex justify-between">
          <button
            style={{ backgroundColor: props.color }}
            className="text-white font-normal px-7 py-2 rounded-full text-base"
          >
            {props.tag}
          </button>
          <button
            style={{ backgroundColor: props.color }}
            className="text-white font-extrabold px-3 py-2 rounded-full"
          >
            <i className="ri-arrow-right-line"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
