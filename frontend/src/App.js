import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ShoppingListApp from "./components/ShoppingListApp";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ShoppingListApp />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;