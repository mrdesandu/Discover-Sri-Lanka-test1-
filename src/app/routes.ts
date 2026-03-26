import { createBrowserRouter } from "react-router";
import { HomeScreen } from "./components/HomeScreen";
import { DetailsScreen } from "./components/DetailsScreen";
import { AddPlaceForm } from "./components/AddPlaceForm";
import { AdminLogin } from "./components/AdminLogin";
import { ProtectedAdminPanel } from "./components/ProtectedAdminPanel";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeScreen,
  },
  {
    path: "/destination/:id",
    Component: DetailsScreen,
  },
  {
    path: "/add-place",
    Component: AddPlaceForm,
  },
  {
    path: "/admin/login",
    Component: AdminLogin,
  },
  {
    path: "/admin",
    Component: ProtectedAdminPanel,
  },
]);