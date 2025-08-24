import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function PaymentConfirmation() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await axios.get(`/api/bill-payment/${id}`);
        setData(res.data.data);
      } catch (err: any) {
        setError(err?.response?.data?.error?.message || "Erro ao buscar pagamento");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id]);

  if (loading) return <div className="p-8 text-center">Carregando...</div>;
  if (error) return <div className="p-8 text-center text-red-600">{error}</div>;
  if (!data) return null;

  return (
    <div className="container mx-auto max-w-lg py-12">
      <Card>
        <CardHeader>
          <CardTitle>Pagamento realizado!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-green-700 font-bold text-lg">
            {data.status === "APPROVED" ? "Aprovado" : data.status}
          </div>
          <div className="text-sm">ID: {data.id}</div>
          <div className="text-sm">Valor: R$ {data.totalAmount?.toFixed(2)}</div>
          <div className="text-sm">Parcelas: {data.installments}</div>
          <div className="text-sm">Cartão: {data.cardSummary?.maskedCardNumber}</div>
          <div className="text-sm">Data: {data.createdAt}</div>
          <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded" onClick={() => navigate("/")}>
            Voltar ao início
          </button>
        </CardContent>
      </Card>
    </div>
  );
}
