import React, { useImperativeHandle, useRef } from "react";

function MyInput({ ref }) {
  const childRef = useRef();
  useImperativeHandle(ref, () => {
    return {
      focus: () => {
        childRef.current.focus();
      },
    };
  });
  return (
    <>
      <input type="text" ref={childRef} />
    </>
  );
}

function ImerativeDemo() {
  const parentRef = useRef();
  const handleClick = () => {
    parentRef.current.focus();
    parentRef.current.value = "arjun";
  };
  return (
    <div>
      <MyInput ref={parentRef} />
      <button onClick={handleClick}>Click</button>
    </div>
  );
}

export default ImerativeDemo;
