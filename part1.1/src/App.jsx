import { useState } from "react";
const App = (props) => {
  const [counter, setCounter] = useState(0);
  // setTimeout(() => {
  //   setCounter(counter + 1);
  // }, 1000);

  const handleClick = () => {
    return console.log("clicked...");
  };
  return (
    <div>
      <p>{counter}</p>
      <div>
        <button
          onClick={() => {
            console.log("clicked...");
            setCounter(counter + 1);
          }}
        >
          increase
        </button>
        <button
          onClick={() => {
            setCounter(0);
          }}
        >
          zero
        </button>
      </div>
    </div>
  );
};
export default App;
