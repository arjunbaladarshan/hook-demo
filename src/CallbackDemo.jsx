import React, { useCallback } from "react";

function CallbackDemo() {
  function abc() {
    console.log("Hello world");
    return "Hello world";
  }

  let something = useCallback(abc, []);

  return (
    <div>
      <button onClick={something}>Click Me</button>
    </div>
  );
}

export default CallbackDemo;
