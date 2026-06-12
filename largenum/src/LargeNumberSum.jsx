import { useState, useMemo } from "react";

function LargeNumberSum() {
  const [count, setCount] = useState(0);

  const totalSum = useMemo(() => {
    console.log("Calculating Sum...");

    let sum = 0;

    for (let i = 1; i <= 100000000; i++) {
      sum += i;
    }

    return sum;
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h1>Large Number Sum</h1>

        <h2>Sum = {totalSum}</h2>

        <h3>Counter : {count}</h3>

        <button onClick={() => setCount(count + 1)}>
          Increase Counter
        </button>
      </div>
    </div>
  );
}

export default LargeNumberSum;