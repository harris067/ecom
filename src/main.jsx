import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux"; // ✅ import Redux Provider
import { store } from "./store/index.js";        // ✅ import your store
import 'bootstrap/dist/css/bootstrap.min.css';
import App from "./App.jsx";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>          {/* ✅ wrap app with Redux */}
 
        <App />
    
    </Provider>
  </React.StrictMode>
);
