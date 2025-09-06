import React from 'react'
import { useGetAllDestinationQuery } from '../api/destinationAPI'
import Destination from './Destination';


function DestinationList() {

  const {data, isLoading, isSuccess, isError, error} = useGetAllDestinationQuery();


  let content;
  if(isLoading) {
    content = <p>Loading...</p>;
  } else if(isSuccess) {
    console.log(data);
    content = data.map((destination) => {
        return(
          <Destination destination = {destination} key={destination.id}></Destination>
        )
    })
  } else if (isError) {
    
    const errMsg =
      error?.error ||
      (typeof error === 'string' ? error : null) ||
      error?.data?.message ||
      error?.data ||
      JSON.stringify(error);

    content = <p className="text-danger">Error: {errMsg}</p>;
  }


  return <div className="pt-3">{content}</div>;
  
}

export default DestinationList