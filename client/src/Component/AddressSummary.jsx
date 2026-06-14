import React from "react";

const AddressSummary = ({ address }) => {
  if (!address || Object.keys(address).length === 0) {
    return <p className="text-gray-500">No address available.</p>;
  }

  // Destructure address with default empty strings for safety
  const {
    firstName = "",
    lastName = "",
    email = "",
    street = "",
    city = "",
    state = "",
    zipcode = "",
    country = "",
    phone = "",
  } = address;

  return (
    <div className="border p-4 rounded shadow bg-white">
      <h3 className="text-xl font-semibold mb-2">Delivery Address</h3>
      <p>
        <strong>Name:</strong> {firstName} {lastName}
      </p>
      <p>
        <strong>Email:</strong> {email}
      </p>
      <p>
        <strong>Street:</strong> {street}
      </p>
      <p>
        <strong>City:</strong> {city}
      </p>
      <p>
        <strong>State:</strong> {state}
      </p>
      <p>
        <strong>Zip:</strong> {zipcode}
      </p>
      <p>
        <strong>Country:</strong> {country}
      </p>
      <p>
        <strong>Phone:</strong> {phone}
      </p>
    </div>
  );
};

export default AddressSummary;
