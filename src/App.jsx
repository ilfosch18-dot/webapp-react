import { BrowserRouter, Routes, Route } from "react-router";

import HomePage from './pages/HomePage';
import ArmorPage from './pages/ArmorPage';
import ComparePage from './pages/ComparePage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/armor" element={<ArmorPage />} />
        <Route path="/compare" element={<ComparePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
