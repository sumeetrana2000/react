import { useState } from "react";
import { useEffect } from "react";

function App() {
  const [count, setCount] = useState(0);
  // const [show, setShow] = useState(true);
  const [text, setText] = useState("");

  useEffect(() => {
    console.log("Code Run Hogya", text);
  }, [text]);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
      <h1>{count}</h1>
      {/* <button onClick={() => setShow(!show)}>Toggle Button</button>
      {show && <p>hello</p>} */}
      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      {text && <p>You typed: {text}</p>}
    </div>
  );
}

export default App;
