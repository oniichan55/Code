import dayjs from "dayjs";
import { Pencil, RefreshCw, User } from "lucide-react";
import { lazy, Suspense, useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { toast } from "react-toastify";

import { Loading } from "@/components/Loading/Loading";
import PaginationComponent from "@/components/PaginationComponent/PaginationComponent";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AuthContainer } from "@/features/Auth/components/AuthContainer/AuthContainer";
import { useGetAbandonedCart } from "@/features/Auth/hook/useGetAbanadonedCart";
import { useGetAllAbandonedCart } from "@/features/Auth/hook/useGetAllAbandonedCart";
import { AbandonedCartModel } from "@/features/Auth/Model/AbandonedCartModel";
import { formatCurrency } from "@/lib/formats";
import { ResponseModelPaginationData } from "@/Model/DefaultApi/ResponseModel";
import { useAuth } from "@/provider/AuthProvider";
import { useModalLoanStore } from "@/provider/ModalLoanProvider";

const LoanApplicationModalLazy = lazy(
  () => import("@/features/Steps/components/LoanApplicationModal/LoanApplicationModal"),
);

export default function AbandonedCart() {
  const { user, setIdAbandonedCart } = useAuth();
  const { setModal, modal } = useModalLoanStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState(() => {
    const pageParam = searchParams.get("page");
    return pageParam ? parseInt(pageParam, 10) : 1;
  });
  const pageSize = 4;
  const {
    dataGetAllAbandonedCart,
    isLoadingGetAllAbandonedCart,
    isErrorGetAllAbandonedCart,
    refetchGetAllAbandonedCart,
  } = useGetAllAbandonedCart({
    enabled: user?.role === "ROLE_ADMIN",
    page: currentPage - 1,
    size: pageSize,
  });
  const { dataGetAbandonedCart, isLoadingGetAbandonedCart, isErrorGetAbandonedCart, refetchGetAbandonedCart } =
    useGetAbandonedCart({
      enabled: user?.role === "ROLE_USER",
      page: currentPage - 1,
      size: pageSize,
    });
  const [data, setData] = useState<ResponseModelPaginationData<AbandonedCartModel>>();
  const [search, setSearch] = useState("");

  // Sincronizar com URL search params
  useEffect(() => {
    const pageParam = searchParams.get("page");
    const pageFromUrl = pageParam ? parseInt(pageParam, 10) : 1;

    if (pageFromUrl !== currentPage) {
      setCurrentPage(pageFromUrl);
    }
  }, [searchParams]);

  // Atualizar URL quando currentPage mudar
  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    const currentPageParam = params.get("page");
    const pageFromUrl = currentPageParam ? parseInt(currentPageParam, 10) : 1;

    if (pageFromUrl !== currentPage) {
      params.set("page", currentPage.toString());
      setSearchParams(params, { replace: true });
    }
  }, [currentPage, searchParams, setSearchParams]);

  useEffect(() => {
    if (isErrorGetAllAbandonedCart) {
      toast.error("Ocorreu um erro ao buscar os carrinhos abandonados");
    }
  }, [isErrorGetAllAbandonedCart]);

  useEffect(() => {
    if (user?.role === "ROLE_USER" && dataGetAbandonedCart) {
      setData(dataGetAbandonedCart?.data as ResponseModelPaginationData<AbandonedCartModel>);
    }

    if (user?.role === "ROLE_ADMIN" && dataGetAllAbandonedCart) {
      setData(dataGetAllAbandonedCart?.data as ResponseModelPaginationData<AbandonedCartModel>);
    }
  }, [dataGetAbandonedCart, dataGetAllAbandonedCart, currentPage]);

  function handleEditAbandonedCart(id: number) {
    setIdAbandonedCart(id);
    setModal(true);
  }

  const handleNextPage = () => {
    if (currentPage < (data?.totalPages || 1)) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleClickIndex = (index: number) => {
    setCurrentPage(index);
  };

  // Função para refazer a query baseada no role do usuário
  const handleRefresh = () => {
    if (user?.role === "ROLE_ADMIN") {
      refetchGetAllAbandonedCart();
    } else {
      refetchGetAbandonedCart();
    }
  };

  const isLoading = isLoadingGetAllAbandonedCart || isLoadingGetAbandonedCart;

  return (
    <AuthContainer>
      <header className="flex flex-col gap-1 px-0">
        <h2 className="text-lg md:text-xl font-bold">Gerenciamento de Carrinhos Abandonados</h2>
        <p className="text-sm md:text-base text-muted-foreground">Veja os carrinhos abandonados no sistema</p>
      </header>

      <div className="w-full border rounded-lg flex flex-col gap-6 px-4 md:px-6 py-4">
        <header className="flex items-center justify-between">
          <div className="w-full flex items-center gap-2">
            <Input type="text" placeholder="Pesquisar usuário" onChange={(e) => setSearch(e.target.value)} />
          </div>
          <Button variant="outline" size="icon" onClick={handleRefresh} disabled={isLoading}>
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
          </Button>
        </header>

        <div className="w-full border rounded-lg">
          <Table className="w-full">
            <TableHeader className="border-b border-b-border">
              <TableRow className="border-none">
                <TableHead className="h-12 px-4 md:px-6">Nome</TableHead>
                <TableHead className="h-12 px-4 md:px-6 hidden md:table-cell">Email</TableHead>
                <TableHead className="h-12 px-4 md:px-6 hidden md:table-cell">Valor</TableHead>
                <TableHead className="h-12 px-4 md:px-6 hidden md:table-cell">Data de criação</TableHead>
                <TableHead className="h-12 px-4 md:px-6">Status</TableHead>
                <TableHead className="h-12 px-4 md:px-6">Ações</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {isLoadingGetAllAbandonedCart ||
              isErrorGetAllAbandonedCart ||
              isLoadingGetAbandonedCart ||
              isErrorGetAbandonedCart ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-12 px-4 md:px-6">
                    <Skeleton className="h-12 w-full" />
                  </TableCell>
                </TableRow>
              ) : data?.content && data.content.length > 0 ? (
                data.content
                  .filter((cart) => cart.fullname.toLowerCase().includes(search.toLowerCase()))
                  .map((cart) => (
                    <TableRow key={cart.id}>
                      <TableCell className="h-12 px-4 md:px-6 gap-2">
                        <div className="flex items-center justify-start gap-2">
                          <Avatar className="w-10 h-10 hidden md:block">
                            <AvatarImage src="https://github.com/shadcn.png" />
                            <AvatarFallback>
                              <User />
                            </AvatarFallback>
                          </Avatar>
                          {cart.fullname}
                        </div>
                      </TableCell>
                      <TableCell className="h-12 px-4 md:px-6 py-4 align-middle hidden md:table-cell">
                        {cart.email}
                      </TableCell>
                      <TableCell className="h-12 px-4 md:px-6 py-4 align-middle hidden md:table-cell">
                        {formatCurrency(cart.amount)}
                      </TableCell>
                      <TableCell className="h-12 px-4 md:px-6 py-4 align-middle hidden md:table-cell">
                        {dayjs(cart.createdAt).format("DD/MM/YYYY")}
                      </TableCell>
                      <TableCell className="h-12 px-4 md:px-6 py-4 align-middle">
                        <Badge
                          className={`py-1 px-3 ${
                            cart.status.includes("COMPLETO")
                              ? "bg-yellow-500 text-white"
                              : cart.status === "FINALIZADO"
                                ? "bg-green-500 text-white"
                                : cart.status === "NOTIFICADO"
                                  ? "bg-blue-500 text-white"
                                  : cart.status === "init"
                                    ? "bg-orange-500 text-white"
                                    : "bg-red-500 text-white"
                          }`}
                        >
                          {cart.status === "init" ? "Em andamento" : cart.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="h-12 px-4 md:px-6 py-4 align-middle">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => handleEditAbandonedCart(cart.id)}
                          disabled={cart.status === "FINALIZADO" || cart.status === "CONCLUIDO_EM_ANALISE"}
                        >
                          <Pencil />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-12 text-center px-4 md:px-6 text-muted-foreground">
                    Nenhum carrinho abandonado encontrado
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {data?.totalItems && data.totalItems > 0 && (
        <CardFooter>
          <PaginationComponent
            currentPage={currentPage}
            totalPages={data?.totalPages || 1}
            onNextPage={handleNextPage}
            onPreviousPage={handlePreviousPage}
            onClickIndex={handleClickIndex}
          />
        </CardFooter>
      )}

      {modal && (
        <Suspense fallback={<Loading />}>
          <LoanApplicationModalLazy isOpen />
        </Suspense>
      )}
    </AuthContainer>
  );
}
