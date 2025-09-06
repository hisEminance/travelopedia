import { useGetRandomDestinationQuery } from "../api/randomDestinationApi";

import React from "react";

function RandomDestination() {
  const { data, isLoading, isSuccess, isError, error } =
    useGetRandomDestinationQuery();
  console.log(data);
  let content;
  if (isLoading) {
    content = <p>Loading...</p>;
  } else if (isSuccess) {
    content = (
      <div className="text-center border p-3">
        <h4 className="text-success">Random Travel Suggestion:</h4>
        {data.city}, {data.country}
      </div>
    );
  }else if (isError) {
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

export default RandomDestination;