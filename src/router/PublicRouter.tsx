import { Outlet } from "react-router";

import { HeaderPublic } from "@/components/HeaderPublic/HeaderPublic";

const PublicRouter = () => {
  return (
    <>
      <HeaderPublic />
      <Outlet />
    </>
  );
};

export default PublicRouter;
