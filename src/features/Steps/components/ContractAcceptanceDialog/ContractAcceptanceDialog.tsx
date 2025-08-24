// src/components/loan/ContractAcceptanceDialog.tsx
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "react-toastify";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";

// Props que o componente poderia receber no futuro
interface ContractAcceptanceDialogProps {
  loanId: string; // ID do empréstimo para a chamada de API real
  onContractAccepted?: (loanId: string) => void; // Callback opcional após aceite
  isChecked: boolean;
  setIsChecked: (isChecked: boolean) => void;
}

export function ContractAcceptanceDialog({
  loanId,
  onContractAccepted,
  isChecked,
  setIsChecked,
}: ContractAcceptanceDialogProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // Controlar o estado aberto/fechado

  // Simulação da função de aceite (substituir pela chamada de API real com useMutation)
  const handleAccept = async () => {
    setIsLoading(true);
    console.log(`Simulando aceite do contrato para o empréstimo ID: ${loanId}`);

    // Simular chamada de API
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // --- Lógica de API real iria aqui ---
    // mutation.mutate(loanId, {
    //   onSuccess: () => { ... },
    //   onError: () => { ... },
    //   onSettled: () => setIsLoading(false),
    // });
    // ------------------------------------

    // Simulação de sucesso
    setIsLoading(false);
    toast.success(
      <div className="flex flex-col gap-2">
        <span>Contrato Aceito (Simulação)</span>
        <span>Contrato para empréstimo {loanId} foi marcado como aceito.</span>
      </div>,
    );
    setIsOpen(false); // Fechar o dialog após sucesso

    if (onContractAccepted) {
      onContractAccepted(loanId); // Chamar callback, se fornecido
    }
  };

  // Placeholder do Contrato
  const loremIpsum = `
    Política de Privacidade – Secbanc

A sua privacidade é importante para nós. É política do Secbanc – Empréstimo Pessoal respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar no site Secbanc – Empréstimo Pessoal, e em outros sites que possuímos e operamos.

Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço. Fazemos isso por meios justos e legais, com o seu conhecimento e consentimento. Também informamos por que estamos coletando e como esses dados serão utilizados.

Apenas retemos as informações coletadas pelo tempo necessário para fornecer o serviço solicitado. Quando armazenamos dados, protegemos dentro de meios comercialmente aceitáveis para evitar perdas, roubos, acesso, divulgação, cópia, uso ou modificação não autorizados.

Não compartilhamos informações de identificação pessoal publicamente ou com terceiros, exceto quando exigido por lei.

Nosso site pode conter links para sites externos que não são operados por nós. Esteja ciente de que não temos controle sobre o conteúdo e práticas desses sites e não podemos aceitar responsabilidade por suas respectivas políticas de privacidade.

Você é livre para recusar a nossa solicitação de informações pessoais, entendendo que talvez não possamos fornecer alguns dos serviços desejados.

O uso continuado do nosso site será considerado como aceitação de nossas práticas em relação à privacidade e às informações pessoais. Se você tiver alguma dúvida sobre como lidamos com dados de usuários e informações pessoais, entre em contato conosco.

Política de Cookies – Secbanc

O que são cookies?
Como é prática comum em quase todos os sites profissionais, este site usa cookies – pequenos arquivos baixados no seu computador – para melhorar sua experiência. Esta página descreve quais informações eles coletam, como os usamos e por que às vezes precisamos armazená-los. Também explicaremos como você pode impedir o armazenamento de cookies, embora isso possa comprometer algumas funcionalidades do site.

Como usamos os cookies?
Utilizamos cookies por diversos motivos, descritos abaixo. Infelizmente, na maioria dos casos, não há opções padrão do setor para desativar os cookies sem desabilitar completamente a funcionalidade que eles adicionam. É recomendável que você mantenha os cookies ativados, a menos que tenha certeza de que não precisa deles.

Desativação de cookies
Você pode ajustar as configurações do seu navegador para impedir a configuração de cookies (consulte a seção de ajuda do navegador). Esteja ciente de que a desativação de cookies afetará a funcionalidade deste e de muitos outros sites. Portanto, é recomendável que você não desative os cookies.

Cookies que definimos

Cookies relacionados à conta: usados durante o processo de cadastro e administração da conta.

Cookies relacionados ao login: mantêm você logado para evitar repetir o login em cada página.

Cookies para boletins informativos: verificam se você está inscrito para mostrar notificações adequadas.

Cookies de processamento de pedidos: essenciais para lembrar os itens entre páginas no processo de compra ou solicitação.

Cookies de pesquisas e questionários: evitam participação repetida e ajudam a fornecer resultados mais precisos.

Cookies de formulários: lembram os dados preenchidos em formulários para futuras interações.

Cookies de preferências do site: salvam suas preferências de uso e aparência do site.

Cookies de terceiros
Podemos usar cookies de terceiros confiáveis, como o Google Analytics, para entender como você utiliza o site e melhorar sua experiência. Esses cookies rastreiam, por exemplo, tempo de navegação e páginas acessadas.

Também utilizamos análises para entender o comportamento de compra, testar funcionalidades e melhorar nosso conteúdo e serviços. Esses cookies são usados para garantir consistência na sua experiência e nos ajudam a tomar decisões de negócios mais precisas.

Compromisso do Usuário

O usuário se compromete a fazer uso adequado dos conteúdos e informações que o Secbanc – Empréstimo Pessoal oferece, e entre outros compromissos:

A) Não se envolver em atividades ilegais ou contrárias à boa fé e à ordem pública;
B) Não difundir propaganda ou conteúdo de natureza racista, xenofóbica, ou relacionado a jogos de azar, pornografia ilegal, apologia ao terrorismo ou contra os direitos humanos;
C) Não causar danos aos sistemas físicos (hardware) e lógicos (software) do Secbanc, seus fornecedores ou terceiros; nem introduzir ou disseminar vírus ou outros sistemas prejudiciais.

Mais informações

Esperamos que essas informações estejam claras. Como mencionado, é geralmente mais seguro manter os cookies ativados, caso você utilize algum recurso específico do nosso site.

Esta política é efetiva a partir de Maio/2025.
  `;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <span className="text-sm text-blue-500 cursor-pointer">contrato</span>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[80vw] md:max-w-[70vw] lg:max-w-[60vw] xl:max-w-[50vw]">
        {" "}
        {/* Ajuste a largura conforme necessário */}
        <DialogHeader>
          <DialogTitle>Contrato de Empréstimo Pessoal</DialogTitle>
          <DialogDescription>
            Leia atentamente os termos e condições antes de aceitar. Empréstimo ID: {loanId}
          </DialogDescription>
        </DialogHeader>
        {/* Área de scroll para o conteúdo do contrato */}
        <ScrollArea className="h-[50vh] w-full rounded-md border p-4 whitespace-pre-wrap">
          {/* * SUBSTITUIR ESTE CONTEÚDO PELA RENDERIZAÇÃO REAL DO CONTRATO (HTML ou PDF)
           * Se for HTML vindo da API: use dangerouslySetInnerHTML com CUIDADO ou mapeie para componentes.
           * Se for PDF: use react-pdf ou um iframe dentro desta ScrollArea.
           */}
          {loremIpsum}
        </ScrollArea>
        <div className="flex items-center space-x-2 mt-4">
          <Checkbox
            id={`terms-${loanId}`}
            aria-label="Aceitar termos do contrato"
            onCheckedChange={(checked) => setIsChecked(checked === true)}
            checked={isChecked}
          />

          <Label
            htmlFor={`terms-${loanId}`}
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Declaro que li, compreendi e aceito integralmente os termos do Contrato.
          </Label>
        </div>
        <DialogFooter className="mt-4">
          {/* Botão Fechar usando DialogClose */}
          <DialogClose asChild>
            <Button variant="outline" disabled={isLoading}>
              Não aceito
            </Button>
          </DialogClose>
          <Button type="button" onClick={handleAccept} disabled={!isChecked || isLoading}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            {isLoading ? "Processando..." : "Aceito"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
