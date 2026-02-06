import { useState } from "react";
import { useEffect } from "react";
export default function Counter(){
    const [count, updatecount] = useState(0);
    function addcounter(){
        updatecount(count + 1)
        document.title = 'Counter : ' + count
    }
    useEffect(() => {
        document.title = 'Counter : ' + count
        console.log('Count changed')
    }, [count]);
    return (
        <>
        <h1>Count : {count}</h1>
        <button onClick={addcounter}>Add</button>
        </>
    )
}