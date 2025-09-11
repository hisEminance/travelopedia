import React, { useState } from "react";
import {
  useDeleteDestinationMutation,
  useUpdateDestinationMutation,
} from "../api/destinationAPI";
import Input from "../Input";

function Destination({ destination }) {
  const [deleteDestination] = useDeleteDestinationMutation();
  const [updateDestination] = useUpdateDestinationMutation();

  const [isUpdating, setIsUpdating] = useState(false);
  const [newCity, setNewCity] = useState("");
  const [newCountry, setNewCountry] = useState("");

  const handleUpdate = () => {
    const city = newCity === "" ? destination.city : newCity;
    const country = newCountry === "" ? destination.country : newCountry;

    updateDestination({
      id: destination.id,
      city,
      country,
      daysNeeded: destination.daysNeeded,
    });

    setNewCity("");
    setNewCountry("");
    setIsUpdating(false);
  };

  return (
    <div
      className="row py-1 align-items-center"
      style={{ borderBottom: "1px solid #333", borderTop: "1px solid #333" }}
      key={destination.id}
    >
      <div className="col-4 offset-2">
        <div className="row">
          <div className="col-6 p-1">
            {isUpdating ? (
              <Input
                placeholder="city..."
                defaultValue={destination.city}
                onChange={(e) => setNewCity(e.target.value)}
              />
            ) : (
              <span>{destination.city}</span>
            )}
          </div>
          <div className="col-6 p-1">
            {isUpdating ? (
              <Input
                placeholder="country..."
                defaultValue={destination.country}
                onChange={(e) => setNewCountry(e.target.value)}
              />
            ) : (
              <span>{destination.country}</span>
            )}
          </div>
        </div>
      </div>

      <div className="col-1 text-warning">{destination.daysNeeded} days</div>

      <div className="col-3 d-flex align-items-start">
        <div className="me-2" style={{ minWidth: 120 }}>
          <button
            className="btn btn-warning w-100 mb-1"
            onClick={() => setIsUpdating((s) => !s)}
          >
            {isUpdating ? "Cancel" : "Edit"}
          </button>

          {isUpdating && (
            <button className="btn btn-primary w-100" onClick={handleUpdate}>
              Update
            </button>
          )}
        </div>

        <div className="col-2">
          <button
            className="btn form-control btn-danger"
            onClick={() => deleteDestination({ id: destination.id })}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default Destination;