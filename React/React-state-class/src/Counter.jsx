import { useState } from "react";

export default function Counter(){
    const [count, setCount] = useState(0);
 
    function incrementCount(){
        setCount((currCount) => {
            return currCount + 1;
        });
        setCount((currCount) => {
            return currCount + 1;
        });
        
        console.log("Count after increment: ", count);
    }

    return (
        <div>
            <h1>Count = {count}</h1>
            <button onClick={incrementCount}>Increase count</button>
        </div>
    );
}