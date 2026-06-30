import React, { useEffect, useMemo, useState } from "react";

function MemoDemo() {
  const [name, setName] = useState("");

  const countReturn = useMemo(() => {
    let count = 0;
    for (let i = 0; i < 1000000000; i++) {
      count += i;
    }
    return count;
  }, []);

  return (
    <div>
      <input
        type="text"
        onChange={(e) => {
          setName(e.target.value);
        }}
      />
      <h1>Count = {countReturn}</h1>
      <h1>Name = {name}</h1>
    </div>
  );
}

export default MemoDemo;
