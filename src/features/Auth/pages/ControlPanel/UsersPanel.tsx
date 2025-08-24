import dayjs from "dayjs";
import { RefreshCw, Search, User } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";

import PaginationComponent from "@/components/PaginationComponent/PaginationComponent";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useGetListAllUsers } from "@/features/Auth/hook/useGetListAllUsers";

export default function UsersPanel() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState(() => {
    const pageParam = searchParams.get("page");
    return pageParam ? parseInt(pageParam, 10) : 1;
  });
  const pageSize = 4;
  const { dataGetListAllUsers, isLoadingGetListAllUsers, refetchGetListAllUsers } = useGetListAllUsers({
    enabled: true,
    page: currentPage - 1,
    size: pageSize,
  });

  // Sincronizar com URL search params
  useEffect(() => {
    const pageParam = searchParams.get("page");
    const pageFromUrl = pageParam ? parseInt(pageParam, 10) : 1;

    setCurrentPage(pageFromUrl);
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

  const handleNextPage = () => {
    if (currentPage < (dataGetListAllUsers?.data.totalPages || 1)) {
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

  return (
    <>
      <CardHeader className="flex flex-col gap-1 px-0">
        <CardTitle className="text-2xl md:text-3xl font-bold text-foreground">Gerenciamento de Usuários</CardTitle>
        <CardDescription className="text-sm md:text-base text-muted-foreground">
          Veja os usuários cadastrados no sistema
        </CardDescription>
      </CardHeader>

      <CardContent className="w-full border border-border rounded-lg flex flex-col gap-6 px-6 py-4 bg-card">
        <header className="flex items-center justify-between">
          <div className="w-full flex items-center gap-2">
            <Input type="text" placeholder="Pesquisar usuário" className="!bg-background" />
            <Button variant="outline" size="icon">
              <Search />
            </Button>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => refetchGetListAllUsers()}
            disabled={isLoadingGetListAllUsers}
            className="ml-2 !bg-background"
          >
            <RefreshCw className={`w-4 h-4 ${isLoadingGetListAllUsers ? "animate-spin" : ""}`} />
          </Button>
        </header>

        <div className="w-full border border-border rounded-lg bg-card">
          <Table className="w-full">
            <TableHeader className="border-b border-border">
              <TableRow className="border-none hover:bg-muted/50">
                <TableHead className="h-12 px-4 md:px-6 text-foreground">Nome</TableHead>
                <TableHead className="h-12 px-4 md:px-6 hidden md:table-cell text-foreground">Email</TableHead>
                <TableHead className="h-12 px-4 md:px-6 text-foreground">Status</TableHead>
                <TableHead className="h-12 px-4 md:px-6 hidden md:table-cell text-foreground">
                  Data de criação
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {isLoadingGetListAllUsers ? (
                <TableRow>
                  <TableCell colSpan={4} className="h-12 text-center px-4 md:px-6">
                    <Skeleton className="w-full h-full" />
                  </TableCell>
                </TableRow>
              ) : dataGetListAllUsers?.data?.content && dataGetListAllUsers.data.content.length > 0 ? (
                dataGetListAllUsers.data.content.map((user) => (
                  <TableRow key={user.id} className="hover:bg-muted/50">
                    <TableCell className="h-12 px-4 md:px-6 gap-2">
                      <div className="flex items-center justify-start gap-2">
                        <Avatar className="w-10 h-10 hidden md:block">
                          <AvatarImage src="https://github.com/shadcn.png" alt={user.fullname} />
                          <AvatarFallback>
                            <User />
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-foreground">{user.fullname}</span>
                      </div>
                    </TableCell>
                    <TableCell className="h-12 px-4 md:px-6 py-4 align-middle hidden md:table-cell text-foreground">
                      {user.email}
                    </TableCell>
                    <TableCell className="h-12 px-4 md:px-6 py-4 align-middle">
                      <Badge
                        className={`py-1 px-3 ${user.status ? "bg-green-500 text-white" : "bg-red-500 text-white"}`}
                      >
                        {user.status ? "Ativo" : "Inativo"}
                      </Badge>
                    </TableCell>
                    <TableCell className="h-12 px-4 md:px-6 py-4 align-middle hidden md:table-cell text-muted-foreground">
                      {dayjs(user.createdAt).format("DD/MM/YYYY")}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="h-12 text-center px-4 md:px-6 text-muted-foreground">
                    Nenhum usuário encontrado
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {dataGetListAllUsers?.data?.totalItems && dataGetListAllUsers.data.totalItems > 0 && (
          <CardFooter>
            <PaginationComponent
              currentPage={currentPage}
              totalPages={dataGetListAllUsers?.data?.totalPages || 1}
              onNextPage={handleNextPage}
              onPreviousPage={handlePreviousPage}
              onClickIndex={handleClickIndex}
            />
          </CardFooter>
        )}
      </CardContent>
    </>
  );
}
