import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import UsercontextProvider from "./contextApi/UserContextProvider";
import { store } from "./store/store.js";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router";
createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <UsercontextProvider>
      <BrowserRouter>
        <StrictMode>
          <App />
        </StrictMode>
      </BrowserRouter>
    </UsercontextProvider>
  </Provider>
);
