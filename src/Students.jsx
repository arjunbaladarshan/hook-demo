import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useFetch from "./useFetch";

function Students() {
  const { data, isLoading } = useFetch(
    "https://62d6c51451e6e8f06f12bd5d.mockapi.io/students",
  );
  return (
    <>
      <Link to="/faculties">Faculties</Link>
      {isLoading && (
        <div class="spinner-border" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
      )}
      {!isLoading && (
        <ul>
          {data.map((stu) => (
            <li>{stu.StudentName}</li>
          ))}
        </ul>
      )}
    </>
  );
}

export default Students;
