import React from "react";
import Dessert from "./components/Dessert";
import YourCart from "./components/YourCart";
import { useFetch } from "./hooks/useFetch";

function App() {
  const [data, isLoading, error] = useFetch(
    "https://json-api.uz/api/project/dessertss/desserts"
  );
  return (
    <div className="container">
      <Dessert />
      <YourCart />
    </div>
  );
}

export default App;
