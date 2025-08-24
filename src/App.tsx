import { lazy, Suspense } from "react";

import { Loading } from "./components/Loading/Loading";
import LogoSecBank from "./components/LogoSecBank/LogoSecBank";
//import { ModeToggle } from "./components/ModeToggle/ModeToggle";
import { useSearchParamsHook } from "./hook/useSearchParamsHook";

const LoginLazy = lazy(() => import("./features/Steps/pages/Login"));
const RegisterLazy = lazy(() => import("./features/Steps/pages/Register/Register"));

export default function App() {
  const { searchParams } = useSearchParamsHook();
  const access = searchParams.get("page") === "login" || searchParams.get("page") === null;

  return (
    <div className="min-h-screen overflow-y-auto">
      <div className="md:flex h-screen">
        {/* Image Section */}
        <div className="hidden md:block md:w-1/2 md:fixed md:h-full bg-background">
          <div className="relative h-full">
            <img
              src="/photo-1556741533-6e6a62bd8b49.avif"
              alt="Payment Success"
              className="w-full h-full object-cover opacity-80"
              loading="lazy"
            />
            {/* Gradiente adaptativo para dark/light */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 via-gray-900/20 to-transparent dark:from-gray-900 dark:via-gray-900/70"></div>

            <div className="absolute bottom-0 left-0 p-8 z-20 max-w-2xl">
              <div
                className="bg-white/90 backdrop-blur-md p-6 rounded-2xl border border-gray-200 shadow-lg animate-slide-in dark:bg-black/30 dark:border-white/10"
                style={{ animationDelay: "0.5s" }}
              >
                <LogoSecBank />
                <h3 className="text-gray-900 text-xl font-bold mb-2 dark:text-white">
                  Experiência de pagamento sem frescura
                </h3>
                <p className="text-gray-700 mb-4 dark:text-white/80">
                  Conclua seu registro para acessar sua conta e gerenciar seus pagamentos com segurança.
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-600 animate-pulse dark:bg-primary"></div>
                  <span className="text-sm text-blue-600 font-medium dark:text-blue-400">
                    +10.000 usuários satisfeitos
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div className="w-full md:w-1/2 md:ml-auto">
          <div className="min-h-screen md:min-h-full bg-background/95 text-foreground backdrop-blur-sm p-6 md:p-12 flex flex-col items-center justify-center relative">
            {/* ModeToggle no canto superior direito 
            <div className="absolute top-4 right-4 z-10">
              ModeToggle />
            </div>
            */}
            <Suspense fallback={<Loading />}>{access ? <LoginLazy /> : <RegisterLazy />}</Suspense>

            {/* App Download Links */}
            <div className="w-full max-w-md mt-8 text-center hidden">
              <p className="text-muted-foreground mb-3">Baixe nosso aplicativo</p>
              <div className="flex justify-center gap-3">
                <button
                  type="button"
                  className="flex items-center gap-2 cursor-pointer bg-secondary hover:bg-secondary/80 px-4 py-2 rounded-lg text-secondary-foreground"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z" />
                  </svg>
                  <span>App Store</span>
                </button>
                <button
                  type="button"
                  className="flex items-center gap-2 cursor-pointer bg-secondary hover:bg-secondary/80 px-4 py-2 rounded-lg text-secondary-foreground"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M10 16.5l6-4.5-6-4.5v9zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                  </svg>
                  <span>Play Store</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
