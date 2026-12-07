import { BrowserRouter, Routes, Route } from "react-router";
import AppLayout from "./layout/AppLayout";
import HomePage from "./pages/HomePage";
import ArmorPage from "./pages/ArmorPage";
import ComparePage from "./pages/ComparePage";
import NotFound from "./pages/NotFound";
import SingleArmorPage from "./pages/SingleArmorPage";
import NewArmor from "./pages/NewArmor";
import UpdateArmorPage from "./pages/UpdateArmorPage";
import LoginPage from "./pages/LoginPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/armor" element={<ArmorPage />} />
          <Route path="/armor/:id" element={<SingleArmorPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/newarmor" element={<NewArmor />} />
          <Route path="/updatearmor/:id" element={<UpdateArmorPage />} />
          <Route path="/start" element={<LoginPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
