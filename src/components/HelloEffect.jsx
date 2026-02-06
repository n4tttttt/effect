import { useEffect } from "react";
import '../App.css'
export default function HelloEffect(){
    useEffect(() => {
        console.log('Component Mounted')
    }, []);
    return (
        <>
        </>
    )
}