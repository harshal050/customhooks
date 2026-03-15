import { useAutoRefreshHook } from '../hooks/AutoRefreshHook'
import type {TodoType}  from "../config/type";

export function AutoRefresh() {

  interface todoResType {
    todo:TodoType[]
    Loading:Boolean
  }

  const {todo,Loading}:todoResType = useAutoRefreshHook();

  if(Loading){
        return <h1>
            Loading...
        </h1>
    } 

    return(
        <>
            {
                todo.map((t:TodoType,idx:number)=>{
                    return <div key={idx}>
                        <h1>{t.id}</h1>
                        <h1>{t.name}</h1>
                    </div>
                })
            }
        </>
    )
}

