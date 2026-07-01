import React, { useState, useTransition } from "react";

function TransitionDemo() {
  const [isPending, startTransition] = useTransition();
  const [data, setData] = useState([]);

  const changeInput = (e) => {
    startTransition(() => {
      let tempArr = [];
      for (let i = 0; i < 100000; i++) {
        tempArr.push(e.target.value + " - " + i);
      }
      setData(tempArr);
    });
  };

  return (
    <>
      <input type="text" onChange={changeInput} />
      {isPending && (
        <div class="spinner-border" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
      )}
      <ul>
        {data.map((ele) => (
          <li>{ele}</li>
        ))}
      </ul>
    </>
  );
}

export default TransitionDemo;
