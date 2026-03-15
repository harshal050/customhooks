import { useEffect, useState } from "react";
import type {TodoType}  from "../config/type";

export const useDataFetchHook = () => {

    const [todo , settodo] = useState<TodoType[]>([]);
    const [Loading,setLoading] = useState<Boolean>(true);

    useEffect(()=>{
        const p = new Promise((resolve) => setTimeout(resolve,1000));
        p.then(()=>{
            setLoading(false)
            settodo([
                {
                    id:"1",
                    name:"harshal"
                },{
                    id:"2",
                    name:"marshal"
                }
            ])
        })
    },[])

    return {
        todo,
        Loading
    }
}