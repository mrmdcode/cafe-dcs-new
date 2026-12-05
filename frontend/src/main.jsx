import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import moment from "moment";
import "./index.css";
import "moment/locale/fa";

moment.locale("fa");

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
