import React, { useRef, useState } from "react";

function RefDemo() {
  const myRef = useRef();
  const myCheckBox = useRef();
  return (
    <div>
      <input type="text" ref={myRef} />
      <input type="checkbox" ref={myCheckBox} />
      <button
        onClick={() => {
          console.log(myCheckBox.current.checked);
        }}
      >
        Click
      </button>
    </div>
  );
}

export default RefDemo;
