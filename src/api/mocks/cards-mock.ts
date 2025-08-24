import { http, HttpResponse } from "msw";

// Mock data para cartões - baseado nos dados reais do backend
const mockCards = [
  {
    id: 1,
    cardholderName: "Celedor Laurens",
    last4: "9434",
    expiryDate: "10/26",
    createdAt: "2025-05-18T17:26:25.329466",
  },
  {
    id: 6,
    cardholderName: "jaimersonilson santos",
    last4: "0000",
    expiryDate: "06/28",
    createdAt: "2025-08-23T18:07:09.939711",
  },
];

// GET /api/cards - Listar cartões do usuário logado
export const getCardsMock = http.get("*/api/cards", () => {
  console.log("🃏 MSW interceptou GET /api/cards");
  console.log("📦 Dados dos cartões:", mockCards);
  return HttpResponse.json({
    success: true,
    data: mockCards,
    message: mockCards.length > 0 ? "Cartões recuperados com sucesso" : "Nenhum cartão encontrado",
  });
});

// GET /api/cards/user/{userId} - Listar cartões de um usuário específico
export const getCardsByUserIdMock = http.get("*/api/cards/user/:userId", ({ params }) => {
  const { userId } = params;
  // Para o mock, vamos retornar todos os cartões independente do userId
  // Em um cenário real, filtraríamos por userId no backend
  console.log("🃏 MSW interceptou GET /api/cards/user/" + userId);

  return HttpResponse.json({
    success: true,
    data: mockCards,
    message: mockCards.length > 0 ? "Cartões recuperados com sucesso" : "Nenhum cartão encontrado para este usuário",
  });
});

// POST /api/cards - Adicionar cartão
export const addCardMock = http.post("*/api/cards", async ({ request }) => {
  console.log("🃏 MSW interceptou POST /api/cards");
  const newCard = (await request.json()) as any;

  // Verificar se já existe um cartão com os mesmos 4 últimos dígitos
  const last4 = newCard.cardNumber.slice(-4);
  const existingCard = mockCards.find((card) => card.last4 === last4);

  if (existingCard) {
    return HttpResponse.json(
      {
        success: false,
        errors: {
          message: "Cartão já cadastrado",
          details: `Já existe um cartão terminado em ${last4}`,
        },
      },
      { status: 400 },
    );
  }

  // Simular criação do cartão (seguindo formato do backend)
  const createdCard = {
    id: mockCards.length + 1,
    cardholderName: newCard.cardholderName,
    last4: newCard.cardNumber.slice(-4),
    expiryDate: newCard.expiryDate,
    createdAt: new Date().toISOString(),
  };

  mockCards.push(createdCard);

  return HttpResponse.json({
    success: true,
    data: createdCard,
    message: "Cartão adicionado com sucesso",
  });
});

// DELETE /api/cards/:id - Deletar cartão
export const deleteCardMock = http.delete("*/api/cards/:id", ({ params }) => {
  const { id } = params;
  console.log("🗑️ MSW interceptou DELETE /api/cards/" + id);
  console.log("📦 Cards antes da deleção:", mockCards);

  const cardIndex = mockCards.findIndex((card) => card.id === Number(id));
  console.log("🔍 Índice encontrado:", cardIndex);

  if (cardIndex === -1) {
    console.log("❌ Cartão não encontrado!");
    return HttpResponse.json(
      {
        success: false,
        errors: {
          message: "Cartão não encontrado",
          details: `Cartão com ID ${id} não encontrado`,
        },
      },
      { status: 404 },
    );
  }

  const deletedCard = mockCards.splice(cardIndex, 1)[0];
  console.log("✅ Cartão deletado:", deletedCard);
  console.log("📦 Cards após deleção:", mockCards);

  return HttpResponse.json({
    success: true,
    data: null,
    message: "Cartão removido com sucesso",
  });
});
