import React from 'react'
import { useState, useEffect } from 'react';

function useFetch(url) {

    const [data, setData] = useState(null);
    const [isPending, setIsPending] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {

      const controller = new AbortController();

      const timer = setTimeout(() => {
        fetch(url, {signal : controller.signal})
        
      .then (res =>{
        if (!res.ok) {
          throw  Error("Could not fetch the data for the resource.");
          
          
        }
        return res.json();
      })
      .then(data => {
        setData(data)
        setIsPending(false)
        setError(null)

      })

      .catch (err => {
        if (err.name === 'AbortError') {
          console.log('Fetch aborted.');
          
          
        }
        else{

          setIsPending(false)
          setError(err.message);
        }
        
      })
        
      }, 1000);


      
      return () =>{
        clearTimeout(timer);
        controller.abort();
        
      } 
      
      
    }, [url]);

  return {data, setData, error, isPending}
}

export default useFetch