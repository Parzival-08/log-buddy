import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";

import HomePage from "./pages/HomePage";
import FltmcPage from "./pages/FltmcPage";
import SystemInfoPage from "./pages/SystemInfoPage";

import "./App.css";

function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/fltmc"
          element={<FltmcPage />}
        />

        <Route
          path="/system"
          element={<SystemInfoPage />}
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;