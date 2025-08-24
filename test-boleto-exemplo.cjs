// Teste do parser de boletos com o exemplo fornecido
const fs = require("fs");

// Simulação das funções (copiadas do TypeScript)
function digitableLineToBarcode(digitableLine) {
  const clean = digitableLine.replace(/\D/g, "");

  if (clean.length !== 47) {
    throw new Error(`Linha digitável deve ter 47 dígitos. Encontrados: ${clean.length}`);
  }

  const banco = clean.substring(0, 3); // AAA
  const moeda = clean.substring(3, 4); // B
  const campo1Parte = clean.substring(4, 9); // CCCCC (sem o DV)
  const campo2Parte = clean.substring(10, 20); // DDDDDDDDDD (sem o DV)
  const campo3Parte = clean.substring(21, 31); // EEEEEEEEEE (sem o DV)
  const dvGeral = clean.substring(32, 33); // K
  const fatorVencimento = clean.substring(33, 37); // UUUU
  const valor = clean.substring(37, 47); // VVVVVVVVVV

  const campoLivre = campo1Parte + campo2Parte + campo3Parte;
  const codigoBarras = banco + moeda + dvGeral + fatorVencimento + valor + campoLivre;

  return codigoBarras;
}

function getBankInfo(bankCode) {
  const banks = {
    "001": { name: "Banco do Brasil", code: "001" },
    "033": { name: "Santander", code: "033" },
    104: { name: "Caixa Econômica Federal", code: "104" },
    237: { name: "Bradesco", code: "237" },
    341: { name: "Itaú Unibanco", code: "341" },
  };
  return banks[bankCode] || null;
}

// Teste com o exemplo fornecido
const linhaDigitavel = "03399868873890000010013297301015311700000131400";

console.log("=== TESTE DO PARSER DE BOLETOS ===");
console.log("Linha digitável:", linhaDigitavel);
console.log();

try {
  // 1. Converter linha digitável para código de barras
  const codigoBarras = digitableLineToBarcode(linhaDigitavel);
  console.log("1. Código de barras convertido:", codigoBarras);
  console.log();

  // 2. Extrair informações
  const bankCode = codigoBarras.substring(0, 3);
  const currencyCode = codigoBarras.substring(3, 4);
  const checkDigit = codigoBarras.substring(4, 5);
  const dueFactor = parseInt(codigoBarras.substring(5, 9));
  const valueInCents = parseInt(codigoBarras.substring(9, 19));
  const freeField = codigoBarras.substring(19, 44);

  console.log("2. Informações extraídas:");
  console.log("   - Código do banco:", bankCode);
  console.log("   - Código da moeda:", currencyCode);
  console.log("   - Dígito verificador:", checkDigit);
  console.log("   - Fator de vencimento:", dueFactor);
  console.log("   - Valor em centavos:", valueInCents);
  console.log("   - Campo livre:", freeField);
  console.log();

  // 3. Calcular valor
  const amount = valueInCents / 100;
  console.log("3. Valor calculado: R$", amount.toFixed(2));

  // 4. Calcular data de vencimento
  let dueDate = null;
  if (dueFactor > 0) {
    if (dueFactor >= 1000 && dueFactor <= 9999) {
      // Novo ciclo: a partir de 22/02/2025 (fatores 1000 a 9999)
      const newBaseDate = new Date(2025, 1, 22); // 22/02/2025
      dueDate = new Date(newBaseDate);
      dueDate.setDate(dueDate.getDate() + (dueFactor - 1000));
      console.log("4. Data de vencimento (novo ciclo 2025+):", dueDate.toLocaleDateString("pt-BR"));
    } else if (dueFactor >= 1 && dueFactor <= 999) {
      // Ciclo original: fatores baixos
      const baseDate = new Date(1997, 9, 7); // 07/10/1997
      dueDate = new Date(baseDate);
      dueDate.setDate(dueDate.getDate() + dueFactor);
      console.log("4. Data de vencimento (ciclo original):", dueDate.toLocaleDateString("pt-BR"));
    } else {
      console.log("4. Data de vencimento: Fator fora do range esperado");
    }
  } else {
    console.log("4. Data de vencimento: Não definida ou inválida");
  }

  // 5. Identificar banco
  const bankInfo = getBankInfo(bankCode);
  console.log("5. Banco:", bankInfo ? bankInfo.name : "Não identificado");

  console.log();
  console.log("=== RESUMO ===");
  console.log("✅ Linha digitável válida");
  console.log("💰 Valor: R$", amount.toFixed(2));
  console.log("📅 Vencimento:", dueDate ? dueDate.toLocaleDateString("pt-BR") : "Não definido");
  console.log("🏦 Banco:", bankInfo ? bankInfo.name : "Código " + bankCode);
} catch (error) {
  console.log("❌ Erro:", error.message);
}
