import React, { useState } from "react";
import { X } from "lucide-react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];

    copyTask.push({ title, details });

    setTask(copyTask);

    setTitle("");
    setDetails("");
  };

  const deleteNote = (idx) => {
    const copyTask = [...task];

    copyTask.splice(idx, 1);

    setTask(copyTask);
  };

  return (
    <div className="h-screen lg:flex bg-slate-600 text-white">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex lg:w-1/2 items-start p-10 gap-4 flex-col"
      >
        <h1 className="text-3xl font-bold">Add Notes</h1>
        {/* Phela Input For Heading */}
        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="px-5 w-full py-2 h-20 font-medium outline-none border-2 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {/* Dusra Textarea For Details */}
        <textarea
          type="text"
          placeholder="Enter Details"
          className="px-5 w-full py-2 h-50 font-medium flex items-start flex-row outline-none border-2 rounded"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />
        <button className="bg-white w-full h-15 font-bold active:bg-gray-200 outline-none text-black px-5 py-2 rounded">
          Add Note
        </button>
      </form>
      <div className="lg:w-1/2 lg:border-l-2 p-10">
        <h1 className="text-3xl font-bold">Recent Notes</h1>
        <div className="flex flex-wrap items-start justify-start gap-8 mt-5 h-[90%] overflow-auto">
          {/* <div className="h-62 w-50 rounded-2xl bg-white"></div> */}
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="flex justify-between flex-col items-start relative h-62 w-50 text-black rounded-2xl bg-cover pt-10 pb-4 px-6 bg-[url('https://imgs.search.brave.com/Z26eSER2gBSIZkgNn2ZMG-RLgVGT2qfdn3H3dPcGR0g/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMTMv/ODY5LzcwMC9zbWFs/bC9ibGFuay1zdGlj/a3ktbm90ZS1yZW1p/bmRlci1wYXBlci1w/bmcucG5n')]"
              >
                {/* <h2 className="absolute top-10 right-5 bg-red-500 p-1 rounded-full text-xs">
                  <X size={16} color="#ffffff" strokeWidth={2.75} />
                </h2> */}
                <div>
                  <h3 className="leading-tight text-xl font-bold">
                    {elem.title}
                  </h3>
                  <p className="mt-4 leading-tight text-sm font-medium text-gray-500">
                    {elem.details}
                  </p>
                </div>
                <button
                  onClick={() => {
                    deleteNote(idx);
                  }}
                  className="w-full cursor-pointer active:scale-95 bg-red-400 text-white py-1 text-xs rounded-xl font-bold "
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
