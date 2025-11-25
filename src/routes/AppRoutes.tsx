import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import ChecklistPage from "../pages/CheckListPage";
import NotFound from "../pages/NotFound";
import ChecklistRespondidoPage from "../pages/ChecklistRespondido";
import ManualLoadingPage from "../pages/ManualLoadingPage";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/checklist" element={<ChecklistPage />} />
        <Route path="/checklist/:id" element={<ChecklistRespondidoPage />} />
        <Route path="/manual-loading/:id" element={<ManualLoadingPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
