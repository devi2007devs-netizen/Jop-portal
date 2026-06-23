import React from "react";

function SearchFilter({
  searchRole,
  setSearchRole,
  searchLocation,
  setSearchLocation,
}) {
  return (
    <div>
      <input
        type="text"
        placeholder="Search Role"
        value={searchRole}
        onChange={(e) => setSearchRole(e.target.value)}
      />

      <input
        type="text"
        placeholder="Location"
        value={searchLocation}
        onChange={(e) => setSearchLocation(e.target.value)}
      />
    </div>
  );
}

export default SearchFilter;