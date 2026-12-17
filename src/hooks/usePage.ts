import { useLocation, useParams, type Params } from "react-router";

type UsePageType = {
  isEditPage: boolean;
  params: Readonly<Params<string>>;
};

function usePage(): UsePageType {
  const location = useLocation();
  const params = useParams();
  const isEditPage = location.pathname.endsWith("/edit");

  return { isEditPage, params };
}

export default usePage;
