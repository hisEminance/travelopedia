import React from "react";

function Input({ value, defaultValue, placeholder, onChange, type = "text" }) {
  return (
    <input
      type={type}
      className="form-control"
      placeholder={placeholder}
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
    />
  );
}

export default Input;