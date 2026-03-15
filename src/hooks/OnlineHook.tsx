import { useEffect, useState } from "react";


export function useOnlineHook():Boolean{
    const [isOnline , setisOnline] = useState<Boolean>(false);

    useEffect(()=>{
        window.addEventListener('online', () => setisOnline(true));
        window.addEventListener('offline', ()=> setisOnline(false));
    })

    return isOnline;
}