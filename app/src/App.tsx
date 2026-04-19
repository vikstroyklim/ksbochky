import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import Catalog from "@/pages/Catalog";
import ModelPage from "@/pages/Model";
import Production from "@/pages/Production";
import Delivery from "@/pages/Delivery";
import Contacts from "@/pages/Contacts";
import NotFound from "@/pages/NotFound";
import SiteLayout from "@/components/layout/SiteLayout";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/catalog/:slug" element={<ModelPage />} />
          <Route path="/production" element={<Production />} />
          <Route path="/delivery" element={<Delivery />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}
