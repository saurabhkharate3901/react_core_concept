import React, { useCallback, useState } from 'react'
import ChildComp from './ChildComp';

function ParentComp() {
    const [count, setCount] = useState(0);

    const handleClick = useCallback(() => {
      console.log("Button clicked!");
    },[]); 

    return (
      <div>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <ChildComp handleClick={handleClick} />
      </div>
    );
}

export default ParentComp
