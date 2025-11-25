import { Outlet } from "react-router-dom";

// This is a wrapper for private routes - it will render ClientLayout or AdminLayout
// based on the route configuration
const PrivateLayout = () => {
  return <Outlet />;
};

export default PrivateLayout;
