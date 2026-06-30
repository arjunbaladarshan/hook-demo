import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Students from "./Students";
import Faculties from "./Faculties";
import MemoDemo from "./MemoDemo";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/students" element={<Students />} />
          <Route path="/faculties" element={<Faculties />} />
          <Route path="/memo" element={<MemoDemo />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
