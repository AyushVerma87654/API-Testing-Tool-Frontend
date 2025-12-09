import { FC } from "react";
import { Routes, Route } from "react-router-dom";
import MainWorkspacePage from "./pages/MainWorkspacePage";
import NavBar from "./components/NavBar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { GuestRoute } from "./components/Routes";

const App: FC = () => {
  return (
    <div className="flex flex-col flex-wrap">
      <NavBar />
      <Routes>
        <Route path="/*" element={<MainWorkspacePage />} />
        <Route
          path="/login"
          element={
            <GuestRoute>
              <Login />
            </GuestRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <GuestRoute>
              <Signup />
            </GuestRoute>
          }
        />
      </Routes>
    </div>
  );
};

export default App;
