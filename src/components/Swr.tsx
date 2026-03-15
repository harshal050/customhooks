import useSWR from "swr";

async function fetcher(url:string){
    const res = await fetch(url);
    return await res.json();
}

export function Swr(){
    const {data,error,isLoading} = useSWR("https://dummyjson.com/products",fetcher);

    if(error){
        return <h1 className="text-red-600">
            {JSON.stringify(error)}
        </h1>
    }

    if(isLoading){
        return <h1>
            Loading...
        </h1>
    }

    return <>
        {
            JSON.stringify(data)
        }
    </>
}