import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MoviePage from "../components/movie_page.jsx";
import Login from "../components/LoginPage.jsx";
import { CookiesProvider } from "react-cookie";
const router = createBrowserRouter([
  {
    path: "/",
    element: <MoviePage />,
  },
  {
    path: "/login",
    element: <Login />,
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CookiesProvider>
      <RouterProvider router={router} />
    </CookiesProvider>
  </StrictMode>
);
