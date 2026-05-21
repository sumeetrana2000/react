import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./Components/Cards.jsx";

const App = () => {
  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=10`
    );
    setUserData(response.data);
  };

  useEffect(
    function () {
      getData();
    },
    [index]
  );

  let printUserData = (
    <h3 className="text-gray-600 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y -1/2">
      Loading...
    </h3>
  );

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return <Card elem={elem} idx={idx} />;
    });
  }

  return (
    <div className="bg-black overflow-auto  h-screen p-4 text-white">
      {/* <h1 className="fixed bg-red-400 text-6xl">{index}</h1> */}
      <div className="flex flex-wrap gap-4">{printUserData}</div>
      <div className="flex justify-center items-center p-4 gap-4">
        <button
          style={{ opacity: index == 1 ? 0.5 : 1 }}
          className="bg-amber-400 text-sm cursor-pointer active:scale-95 rounded-xl px-4 py-2 font-semibold text-black"
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1);
            }
          }}
        >
          Prev
        </button>
        <h4>Page {index}</h4>
        <button
          className="bg-amber-400 text-sm cursor-pointer active:scale-95 rounded-xl px-4 py-2 font-semibold text-black"
          onClick={() => {
            setIndex(index + 1);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
