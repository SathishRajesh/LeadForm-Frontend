import { BrowserRouter, Routes, Route } from "react-router-dom";
import LeadForm from "./components/LeadFrom";
import LeadList from "./components/LeadList";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LeadForm />} />
        <Route path="/leads" element={<LeadList />} />
      </Routes>
    </BrowserRouter>
  );
}
  