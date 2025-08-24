import { CheckCircle } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router";

import LogoSecBank from "@/components/LogoSecBank/LogoSecBank";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { initialFormData, useMultiStepStateStore } from "@/provider/MultiStepStateProvider";

export default function ThankYouPage() {
  const currentYear = new Date().getFullYear();
  const { setFormData } = useMultiStepStateStore();

  useEffect(() => {
    setFormData(initialFormData);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 flex flex-col items-center justify-center p-6 font-sans">
      <Card className="w-full max-w-xl bg-gray-900/80 border border-gray-700 text-white shadow-2xl backdrop-blur-md animate-fade-in-up">
        <CardHeader className="flex flex-col items-center justify-center text-center gap-2">
          <LogoSecBank classNameImg="w-22 h-16 mb-0" classNameText="text-4xl font-bold" />
          <div className="h-auto flex items-center gap-2 mb-0">
            <CheckCircle size={28} className="text-green-500" />
            <CardTitle className="text-3xl font-bold">Obrigado!</CardTitle>
          </div>
          <p className="text-gray-400 text-sm">Sua solicitação foi enviada com sucesso.</p>
        </CardHeader>

        <CardContent className="text-center space-y-6 px-6 pb-8">
          <p className="text-gray-300 text-lg">
            Nossa equipe está analisando os dados e faremos o possível para aprovar seu empréstimo em até{" "}
            <span className="font-semibold text-blue-400">30 minutos</span>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
            <Link to="/" className="w-full sm:w-auto">
              <Button
                variant="outline"
                className="w-full border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white transition duration-300"
              >
                Voltar ao site
              </Button>
            </Link>

            <Link to="/?page=login" className="w-full sm:w-auto">
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white transition duration-300">
                Fazer login
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      <footer className="mt-10 text-center text-sm text-gray-500">
        &copy; {currentYear} SecBank. Todos os direitos reservados.
      </footer>
    </div>
  );
}
