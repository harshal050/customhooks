import { useOnlineHook } from "../hooks/OnlineHook";

export function Online(){
    const isOnline:Boolean = useOnlineHook();
    return <>
        isOnline : {isOnline}
    </>
}