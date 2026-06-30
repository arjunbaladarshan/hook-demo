import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useFetch from "./useFetch";

function Faculties() {
  const { data, isLoading } = useFetch(
    "https://62d6c51451e6e8f06f12bd5d.mockapi.io/faculties",
  );
  return (
    <div>
      <Link to="/students">Students</Link>
      {isLoading && (
        <div class="spinner-border" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
      )}
      {!isLoading && (
        <ol>
          {data.map((fac) => (
            <li>{fac.facultyName}</li>
          ))}
        </ol>
      )}
    </div>
  );
}

export default Faculties;
