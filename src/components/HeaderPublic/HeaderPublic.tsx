import { useSearchParamsHook } from "@/hook/useSearchParamsHook";

import LogoSecBank from "../LogoSecBank/LogoSecBank";

export function HeaderPublic() {
  const { handleSearchParams, searchParams } = useSearchParamsHook();
  const access = searchParams.get("page") === "login" || searchParams.get("page") === null;

  return (
    <header className="md:hidden p-4 flex justify-between items-center bg-white shadow-sm">
      <LogoSecBank className="mb-0" />
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => handleSearchParams("page", "login")}
          className={`px-3 py-1 rounded-full text-sm font-medium ${
            access ? "bg-blue-600 text-white" : "bg-transparent text-gray-700 hover:bg-gray-100"
          }`}
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => handleSearchParams("page", "register")}
          className={`px-3 py-1 rounded-full text-sm font-medium ${
            !access ? "bg-blue-600 text-white" : "bg-transparent text-gray-700 hover:bg-gray-100"
          }`}
        >
          Cadastro
        </button>
      </div>
    </header>
  );
}
