import { useState } from "react";
import { useEffect } from "react";
export default function Api(){
    const [info, setData] = useState('');
    const [a, b] = useState('');
    useEffect(() => {
        fetch(`https://botw-compendium.herokuapp.com/api/v3/compendium/entry/229`)
        .then(res => res.json())
        .then(data => setData(data))
    }, []);
    return (
        <>
        
        <p>{JSON.stringify(info)}</p>
        </>
    )
}