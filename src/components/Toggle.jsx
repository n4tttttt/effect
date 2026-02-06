import { use, useState } from "react";
import { useEffect } from "react";

export default function Toggle(){
    const [bool, Toggle] = useState(false)
    const [status, updatestatus] = useState('OFF')
    useEffect(() => {
        let button = document.getElementById('togglebutton')
        if (bool === true){
            console.log('effect is running')
            updatestatus('ON')
        }else{
            updatestatus('OFF')
        }
    }, [bool]);
    return(
        <button onClick={() => Toggle(!bool)}>{status}</button>
    )
}