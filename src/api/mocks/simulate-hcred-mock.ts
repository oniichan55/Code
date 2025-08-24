import { http, HttpResponse } from "msw";

import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";
import { HCredModel } from "@/Model/HCred/HCredModel";

import { SimulateHCredProps } from "../../features/Steps/api/simulate-hcred";

export const simulateHcredMock = http.post<never, SimulateHCredProps, ResponseModel<HCredModel[]>>(
  `${import.meta.env.VITE_API_URL}/api/simular`,
  async () => {
    return HttpResponse.json({
      message: "Simulação realizada com sucesso.",
      data: [
        {
          prazo: "3",
          parcela: "496.12",
          limite: "1488.35",
        },
        {
          prazo: "4",
          parcela: "372.30",
          limite: "1488.35",
        },
        {
          prazo: "5",
          parcela: "311.04",
          limite: "1488.35",
        },
        {
          prazo: "6",
          parcela: "276.10",
          limite: "1488.35",
        },
        {
          prazo: "7",
          parcela: "252.03",
          limite: "1488.35",
        },
        {
          prazo: "8",
          parcela: "252.03",
          limite: "1488.35",
        },
        {
          prazo: "9",
          parcela: "252.03",
          limite: "1488.35",
        },
        {
          prazo: "10",
          parcela: "252.03",
          limite: "1488.35",
        },
        {
          prazo: "11",
          parcela: "252.03",
          limite: "1488.35",
        },
        {
          prazo: "12",
          parcela: "252.03",
          limite: "1488.35",
        },
        {
          prazo: "13",
          parcela: "252.03",
          limite: "1488.35",
        },
        {
          prazo: "14",
          parcela: "252.03",
          limite: "1488.35",
        },
        {
          prazo: "15",
          parcela: "252.03",
          limite: "1488.35",
        },
        {
          prazo: "16",
          parcela: "252.03",
          limite: "1488.35",
        },
        {
          prazo: "17",
          parcela: "252.03",
          limite: "1488.35",
        },
        {
          prazo: "18",
          parcela: "252.03",
          limite: "1488.35",
        },
      ],
    });
  },
);
