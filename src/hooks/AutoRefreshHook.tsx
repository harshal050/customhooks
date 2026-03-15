import { useEffect, useState } from "react";
import type {TodoType}  from "../config/type";

export const useAutoRefreshHook = () => {

    const [todo , settodo] = useState<TodoType[]>([]);
    const [Loading,setLoading] = useState<Boolean>(true);

    function FetchData(){
        const p = new Promise((resolve) => setTimeout(resolve,1000));
        p.then(()=>{
            setLoading(false)
            settodo([
                {
                    id:"1",
                    name:Math.random().toString()
                },{
                    id:"2",
                    name:Math.random().toString()
                }
            ])
        })
    }

    useEffect(()=>{
        setInterval(FetchData,1000);
    },[])

    return {
        todo,
        Loading
    }
}