import React from 'react'
import { getErrorMessage } from '../ErrorMessage';
import { useGetAllDestinationQuery } from '../api/destinationAPI'
import Destination from './Destination';


function DestinationList() {

  const {data, isLoading, isSuccess, isError, error} = useGetAllDestinationQuery();


  let content;
  if(isLoading) {
    content = <p>Loading...</p>;
  } else if(isSuccess) {
    content = data.map((destination) => {
        return(
          <Destination destination = {destination} key={destination.id}></Destination>
        )
    })
  } else if (isError) {
  const errMsg = getErrorMessage(error);
  content = <p className="text-danger">Error: {errMsg}</p>;
}


  return <div className="pt-3">{content}</div>;
  
}

export default DestinationList;