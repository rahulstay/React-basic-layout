import React from "react";
import "./Expenses.css";
import fbg from "../assets/fbg.png";
function Expenses() {
  return (
    <section className="expenses">
      <div className="expenses-left">
        <h2>More Master and Simplify household expenses.</h2>
        <ul>
          <li>Earn variable interest rates of 1.60% AER, paid monthly.</li>
          <li>Set aside money for large purchases or reinvestment.</li>
          <li>Deposit extra cash and receive interest without minimum deposit.</li>
          <li>Automatically save for unplanned business expenses.</li>
        </ul>
        <button className="btn-secondary">More about Tax Pots</button>
      </div>
      <div className="expenses-right">
        <img src={fbg} alt="Finance dashboard" />
      </div>
    </section>
  );
}

export default Expenses;
