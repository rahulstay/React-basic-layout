import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Expenses from "./components/Expenses";
import Identity from "./components/Identity";
import CustomBanking from "./components/CustomBanking";
import Tools from "./components/Tools";
import Join from "./components/Join";
import Impact from "./components/Impact";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Features />
      <Expenses />
      <Identity />
      <CustomBanking />
      <Tools />
      <Join />
      <Impact />
      <Footer />
    </div>
  );
}

export default App;
