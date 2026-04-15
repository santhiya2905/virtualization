import { useState, useEffect } from "react";
import ChildComponent from "./ChildComponent";

const ParentComponent = () => {
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    console.log("testing");
    console.log("Count:", count);
  }, [count]);

  return (
    <div>
      <h2>Count from child: {count}</h2>
      <ChildComponent count={count} onCountChange={setCount} />
    </div>
  );
};

export default ParentComponent;