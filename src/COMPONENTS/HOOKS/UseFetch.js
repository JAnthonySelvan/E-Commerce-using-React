import { useEffect, useState } from "react";
import axios from "axios"
function useFetch(url){
    let [products, setProducts] = useState([]);
    let [error,setError] = useState("")
    let [loading,setLoading]= useState(true)
    useEffect(()=>{
        let fetchApi = async()=>{
            try{
            // let res = await fetch(url)
            // if(res.ok){
            //     let data = await res.json()
            //     setProducts(data)
            // }
            // else{
            //     throw new Error("Unable to Fetch")
            // }
            let response = await axios.get(url)
            setProducts(response.data)

        }
        catch(err){
                setError(err.message)
        }
        finally{
            setLoading(false)
        }

        }
        fetchApi()
    },[])
    return {products,error,loading,setProducts}
}

export default useFetch