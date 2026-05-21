import React from "react";

const Cards = (props) => {
  return (
    <div>
      <a href={props.elem.url} target="_blank">
        <div key={props.idx}>
          <div className="h-60 w-64 bg-white overflow-hidden rounded-xl">
            <img
              className="h-full w-full object-cover"
              src={props.elem.download_url}
              alt=""
            />
          </div>
          <h2 className="font-medium text-lg">{props.elem.author}</h2>
        </div>
      </a>
    </div>
  );
};

export default Cards;
