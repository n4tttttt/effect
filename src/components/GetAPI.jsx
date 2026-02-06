import { useState } from "react";
import { useEffect } from "react";
export default function Api(){
    const [info, setData] = useState('');
    const [load, updateload] = useState('Loading');
    const [id, updateid] = useState(229);
    useEffect(() => {
        fetch(`https://botw-compendium.herokuapp.com/api/v3/compendium/entry/${id}`)
        .then(res => res.json())
        .then(data => setData(data))
        .then(updateload(''))
    }, [id]);
    return (
        <>
        <h1>{load}</h1>
        {load != 'Loading' && <input value={id} onChange={(e) => updateid(e.target.value)} type="number"></input>}
        {load != 'Loading' && <div>{JSON.stringify(info)}</div>}
        <p></p>
        </>
    )
}