import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./Container/App";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./Storage";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { MenuItemCard } from "./Components/Page/Home";
import { MenuItemDetails, MenuItemUpsert } from "./Pages";
import {MenuItemList} from "./Components/Page/Home";
const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(
  <Provider store={store}>
    <BrowserRouter>
  {/*  <MenuItemCard menuItem={menuItems.map((item) => (
  <MenuItemCard key={item.id} menuItem={item} />
))}/>*/}
      <ToastContainer />
      <App />
    </BrowserRouter>
  </Provider>
);