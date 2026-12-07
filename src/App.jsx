import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./common/header";
import Footer from "./common/footer";
import ScrollToTop from "./common/ScrollToTop";
import Home from "./pages/Home/Home";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
