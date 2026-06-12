import { useState } from "react";

// Custom Hook
function useCounter(initialValue = 10) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);
  const reset = () => setCount(initialValue);

  return { count, increment, decrement, reset };
}

function CustomHookCounter() {
  const { count, increment, decrement, reset } = useCounter();

  return (
    <div className="container">
      <h1>Custom Hook Counter</h1>

      <h2>Count : {count}</h2>

      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default CustomHookCounter;