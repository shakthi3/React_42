import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Button from "./Button";
import LivePreview from "./LivePreview";
import Toggle from "./Toggle";
import Counter from "./Counter";
import FocusButton from "./FocusButton";
import PersistCounter from "./PersistCounter";
import ProductMap from "./ProductMap";
import NoProductMap from "./NoProductMap";
import InputFilter from "./InputFilter";
import HighlightItem from "./HighlightItem";
import SignupControlled from "./SignupControlled";
import Validation from "./Validation";
import PrintFormData from "./PrintFormData";
import Reset from "./Reset";
import Reusable from "./Reusable";
import ReusableButton from "./ReusableButton";
import HeaderFooter from "./HeaderFooter";
import LayoutPage from "./LayoutPage";

import SmallPage from "./SmallPage";

import UserData from "./UserData";
import Refresh from "./Refresh";
import UseMemo from "./UseMemo";
import FilterEffect from "./FilterEffect";
import CleanupEffect from "./CleanupEffect";
import { Routes, Route, Link } from "react-router-dom";

import Home from "./Home";
import About from "./About";
import Users from "./Users";
import LinkNavbar from "./LinkNavbar";

function App() {
  return (
    // <ReusableButton label="Click Me" onClick={() => alert("Button Clicked!")} />
    // <HeaderFooter />
    // <LayoutPage />

    // <SmallPage />

    // <div className="App">
    //   <LivePreview />
    // </div>

    // <Toggle />
    // <Counter />
    // <FocusButton />
    // <PersistCounter />
    // <ProductMap />
    // <NoProductMap />
    // <InputFilter />
    // <HighlightItem />

    // <SignupControlled />
    // <Validation />
    // <PrintFormData />
    // <Reset />
    // <Reusable />
    // <UserData />
    // <Refresh />
    // <UseMemo />
    // <FilterEffect />
    // <CleanupEffect />

    // <h1>React Router Installed Successfully</h1>

    // <div style={{ padding: "20px" }}>
    //   <nav style={{ marginBottom: "20px" }}>
    //     <Link to="/" style={{ marginRight: "10px" }}>
    //       Home
    //     </Link>

    //     <Link to="/about" style={{ marginRight: "10px" }}>
    //       About
    //     </Link>

    //     <Link to="/users">Users</Link>
    //   </nav>

    //   <Routes>
    //     <Route path="/" element={<Home />} />
    //     <Route path="/about" element={<About />} />
    //     <Route path="/users" element={<Users />} />
    //   </Routes>
    // </div>

    <LinkNavbar />
  );
}

export default App;
