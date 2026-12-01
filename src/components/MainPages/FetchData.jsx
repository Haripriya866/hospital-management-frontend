import React,{useState,useEffect} from 'react'
import axios from 'axios'

const useFetchData = (apiUrl) => {
    const [data,setData]=useState([])
    const getData=async()=>{
        try{
            const result=await axios.get(apiUrl)
            setData(result.data)
        }
        catch(error){
            console.error("Error fetching data: ",error)
        }
    }
    useEffect(()=>{
        getData()

    },[])
  return data
}

export default useFetchData


