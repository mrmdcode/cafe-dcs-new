import { useEffect, useState } from "react";
import { httpRequests } from "../utils/api";

const useAxios = () => {
  const [response, setResponse] = useState([]);


  const getRequest = async (options) => {
    try{
      const data = await httpRequests.request(options);
      setResponse(data);
      console.log(data);
    }catch (err){
      console.log(err)
    }
  }
  
  
  return { response, getRequest };
};

export default useAxios;
