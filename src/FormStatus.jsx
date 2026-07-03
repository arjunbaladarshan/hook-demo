import React from "react";
import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();
  return <input type="submit" disabled={pending} />;
}

function FormStatus() {
  return (
    <div>
      <form
        action={async () => {
          await fetch("https://62d6c51451e6e8f06f12bd5d.mockapi.io/faculties");
          await fetch("https://62d6c51451e6e8f06f12bd5d.mockapi.io/faculties");
          await fetch("https://62d6c51451e6e8f06f12bd5d.mockapi.io/faculties");
          await fetch("https://62d6c51451e6e8f06f12bd5d.mockapi.io/faculties");
          await fetch("https://62d6c51451e6e8f06f12bd5d.mockapi.io/faculties");
          console.log("Return");
        }}
      >
        <input type="text" />
        <input type="text" />
        <input type="text" />
        <input type="text" />
        <SubmitButton />
      </form>
    </div>
  );
}

export default FormStatus;
