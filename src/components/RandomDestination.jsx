import { useGetRandomDestinationQuery } from "../api/randomDestinationApi";
import { getErrorMessage } from "../ErrorMessage";
import React from "react";

function RandomDestination() {
  const { data, isLoading, isSuccess, isError, error } =
    useGetRandomDestinationQuery();
  

  let content;
  if (isLoading) {
    content = <p>Loading...</p>;
  } else if (isSuccess) {
    const city = data?.results?.[0]?.location?.city;
    const country = data?.results?.[0]?.location?.country;
    content = (
      <div className="text-center border p-3">
        <h4 className="text-success">Random Travel Suggestion:</h4>
        {city}, {country}
      </div>
    );
  } else if (isError) {
  const errMsg = getErrorMessage(error);
  content = <p className="text-danger">Error: {errMsg}</p>;
}

  return <div className="pt-3">{content}</div>;
}

export default RandomDestination;
