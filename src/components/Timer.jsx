import { useState } from "react";
import { useEffect } from "react";

export default function Timer(){
    const [second, updatesec] = useState(0);
    const [minute, updatemin] = useState(0);
    useEffect(() => {
        const id = setInterval(() => {
            updatesec(second + 1)
            if (second >= 60){
                updatesec(0)
                updatemin(minute + 1)
            }
        }, 1000);
    return () => {
        clearInterval(id);
    }}, [second, minute]);
    return (
        <>
        <h1>{minute}:{second}</h1>
        </>
    )
}