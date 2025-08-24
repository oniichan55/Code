import { useState } from "react";

import type { Card } from "@/types/billPayment";

interface CardSelectProps {
  cards: Card[];
  value: string | null;
  onChange: (id: string | null) => void;
  loading?: boolean;
  error?: string | null;
}

export const CardSelect: React.FC<CardSelectProps> = ({ cards, value, onChange }) => {
  const [showModal, setShowModal] = useState(false);
  const [expiry, setExpiry] = useState("");

  // Função de máscara MM/AA
  function handleExpiryChange(e: React.ChangeEvent<HTMLInputElement>) {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 2) value = value.slice(0, 2) + "/" + value.slice(2, 4);
    setExpiry(value.slice(0, 5));
  }

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Selecione o cartão</label>
      <div className="flex flex-col gap-2">
        {cards.map((card) => (
          <button
            key={card.id}
            type="button"
            className={`flex items-center justify-between border rounded-lg px-4 py-3 transition-all ${
              value === card.id ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"
            }`}
            onClick={() => onChange(card.id)}
          >
            <div className="flex flex-col items-start">
              <span className="font-medium text-gray-900">{card.cardholderName}</span>
              <span className="text-xs text-gray-500 font-mono">**** **** **** {card.last4}</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-xs text-gray-500">{card.expiryDate}</span>
              {value === card.id && <span className="text-blue-600 text-xs font-semibold">✓</span>}
            </div>
          </button>
        ))}
        <button
          type="button"
          className="border-2 border-dashed border-blue-400 rounded-lg px-4 py-3 text-blue-600 font-medium hover:bg-blue-50 transition-all mt-2"
          onClick={() => setShowModal(true)}
        >
          + Adicionar novo cartão
        </button>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
              onClick={() => setShowModal(false)}
            >
              &times;
            </button>
            <h2 className="text-lg font-semibold mb-4">Adicionar novo cartão</h2>
            {/* Formulário de cadastro de cartão */}
            <form /* onSubmit={} */ className="space-y-3">
              <div>
                <label className="block text-sm font-medium mb-1">Nome impresso no cartão</label>
                <input type="text" className="w-full border rounded px-3 py-2" required maxLength={50} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Número do cartão</label>
                <input
                  type="text"
                  className="w-full border rounded px-3 py-2 font-mono"
                  required
                  maxLength={19}
                  placeholder="**** **** **** 1234"
                />
              </div>
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="block text-sm font-medium mb-1">Validade</label>
                  <input
                    type="text"
                    className="w-full border rounded px-3 py-2 font-mono"
                    required
                    maxLength={5}
                    placeholder="MM/AA"
                    value={expiry}
                    onChange={handleExpiryChange}
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium mb-1">CVV</label>
                  <input type="password" className="w-full border rounded px-3 py-2 font-mono" required maxLength={4} />
                </div>
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <button type="button" className="px-4 py-2 rounded border" onClick={() => setShowModal(false)}>
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-blue-600 text-white font-semibold hover:bg-blue-700"
                >
                  Salvar cartão
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CardSelect;
