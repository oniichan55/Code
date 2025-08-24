import { useNavigate, useSearchParams } from "react-router";

export function useSearchParamsHook() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  function handleSearchParams(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (key === "page") {
      params.set(key, value);
    } else {
      if (searchParams.get(key)) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    }

    setSearchParams(params);

    if (key === "page") {
      navigate({
        pathname: window.location.pathname,
        search: params.toString(),
      });
    }
  }

  return { searchParams, setSearchParams, handleSearchParams };
}
