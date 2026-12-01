import { useState, useEffect } from "react";

const App = () => {
  const [count, setCount] = useState(0);
  const [secondCount, setSecondCount] = useState(0);

  //useEffect Dependency Array behaviours
  // No dependency Array - effect  will run on every re-render,
  // that means no matter what useState variable is being updated, it will run.

  //Empty dependency Array - effect will run only on the first load of the component.

  //Dependency array with useState variable - Effect will run when useState variable value
  // changes, or respective setter function of the useState variable is called.

  useEffect(() => {
    // setCount(count + 1); Do Not do this!!!!!!!
    document.title = `You clicked ${count} times, another clicked ${secondCount} times`;
  }, [count, secondCount]);

  return (
    <div className="d-flex justify-content-center">
      <p>You clicked {count} times</p>
      <button
        className="btn btn-primary ml-3"
        onClick={() => setCount(count + 1)}
      >
        Click me
      </button>

      <p>You clicked {secondCount} times</p>
      <button
        className="btn btn-primary ml-3"
        onClick={() => setSecondCount(secondCount + 1)}
      >
        Click me
      </button>
    </div>
  );
};

export default App;
