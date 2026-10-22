import { useState } from "react";

// export const Display = ({ counter }) => <p>{counter}</p>;

// export const Button = ({ onClick, text }) => (
//   <button onClick={onClick}>{text}</button>
// );

const History = (props) => {
  if (props.allClicks.length === 0) {
    return <div>the app is used by clicking the buttons;</div>;
  }
  return <div>Clickks history : {props.allClicks.join(" ")}</div>;
};

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>;

const App = () => {
  // const [left, setLeft] = useState(0);
  // const [right, setRight] = useState(0);

  //  const handleLeftClick = () => {
  //   setAll(allClicks.concat('L'))
  //   setLeft(left + 1)
  // }

  // const handleRightClick = () => {
  //   setAll(allClicks.concat('R'))
  //   setRight(right + 1)
  // }

  // console.log("rendering with counter value", counter);

  // const increaseByOne = () => {
  //   console.log("increasing, value before", counter);
  //   setCounter(counter + 1);
  // };

  // const decreaseByOne = () => {
  //   console.log("decreasing, value before", counter);
  //   setCounter(counter - 1);
  // };

  // const setToZero = () => {
  //   console.log("resetting to zero, value before", counter);
  //   setCounter(0);
  // };

  // const [clicks, setClicks] = useState({ left: 0, right: 0 });
  const [allClicks, setAllClicls] = useState([]);
  const [left, setLeft] = useState(0);
  const [right, setRight] = useState(0);
  const [total, setTotal] = useState(0);

  const handleLeftClick = () => {
    setAllClicls(allClicks.concat("L"));
    const updateLeft = left + 1;
    setLeft(updateLeft);
    setTotal(updateLeft + right);
  };

  const handleRightClick = () => {
    setAllClicls(allClicks.concat("R"));
    const updateRight = right + 1;
    setRight(updateRight);
    setTotal(left + updateRight);
  };

  //these are the Event Handlers
  // the ...clicks make a copy of the clicks object components
  // const handleLeftClick = () => {
  //   setAllClicls(allClicks.concat("L "));
  //   const newClicks = { ...clicks, left: clicks.left + 1 };
  //   setClicks(newClicks);
  // };
  // const handleRightClick = () => {
  //   setAllClicls(allClicks.concat("R "));

  //   const newClicks = { ...clicks, right: clicks.right + 1 };
  //   setClicks(newClicks);
  // };

  return (
    <>
      <div>
        {left}
        <Button onClick={handleLeftClick} text={"left"} />
        <Button onClick={handleRightClick} text={"right"} />

        {right}
        <p>Total : {total}</p>
        <History allClicks={allClicks} />
      </div>
    </>
  );
};
export default App;
