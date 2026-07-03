import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Students from "./Students";
import Faculties from "./Faculties";
import MemoDemo from "./MemoDemo";
import CallbackDemo from "./CallbackDemo";
import RefDemo from "./RefDemo";
import TransitionDemo from "./TransitionDemo";
import DefferedDemo from "./DefferedDemo";
import ImerativeDemo from "./ImerativeDemo";
import OptimisticDemo from "./OptimisticDemo";
import FormStatus from "./FormStatus";
import ReducerDemo from "./ReducerDemo";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/students" element={<Students />} />
          <Route path="/faculties" element={<Faculties />} />
          <Route path="/memo" element={<MemoDemo />} />
          <Route path="/callback" element={<CallbackDemo />} />
          <Route path="/ref" element={<RefDemo />} />
          <Route path="/transition" element={<TransitionDemo />} />
          <Route path="/defer" element={<DefferedDemo />} />
          <Route path="/imperative" element={<ImerativeDemo />} />
          <Route path="/optimistic" element={<OptimisticDemo />} />
          <Route path="/reducerdemo" element={<ReducerDemo />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
