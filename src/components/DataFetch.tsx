import { useDataFetchHook } from '../hooks/DataFatchingHook'
import type {TodoType}  from "../config/type";

export function DataFetch() {

  interface todoResType {
    todo:TodoType[]
    Loading:Boolean
  }

  const {todo,Loading}:todoResType = useDataFetchHook();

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

