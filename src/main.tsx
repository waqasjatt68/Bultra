import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import { MainLayout } from "./app/MainLayout";
import { MainPage } from "./app/pages/MainPage";
import { OneWeekPage } from "./app/components/oneWeekPage";
import { OneMonthPage } from "./app/pages/OneMonthPage";
import { OneYearPage } from "./app/pages/OneYearPage";
import "./styles/index.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <OneWeekPage /> },
      { path: "months", element: <MainPage /> },
      { path: "month", element: <OneMonthPage /> },
      { path: "year", element: <OneYearPage /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />
);
