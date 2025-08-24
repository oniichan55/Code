// src/utils/boletoParser.ts

export interface BoletoData {
  barcode: string;
  amount: number;
  dueDate: Date | null;
  bankCode: string;
  documentNumber: string;
  recipientName?: string;
  recipientDocument?: string;
  isValid: boolean;
  errors: string[];
}

/**
 * Converte linha digitável (47 dígitos) para código de barras (44 dígitos)
 * Baseado nas especificações FEBRABAN
 */
export function digitableLineToBarcode(digitableLine: string): string {
  // Remove formatação e mantém apenas números
  const clean = digitableLine.replace(/\D/g, "");

  if (clean.length !== 47) {
    throw new Error(`Linha digitável deve ter 47 dígitos. Encontrados: ${clean.length}`);
  }

  // Campos da linha digitável:
  // Campo 1: AAABC.CCCCX (10 dígitos) - posições 0-9
  // Campo 2: DDDDD.DDDDDY (11 dígitos) - posições 10-20
  // Campo 3: EEEEE.EEEEEEZ (11 dígitos) - posições 21-31
  // Campo 4: K (1 dígito) - posição 32
  // Campo 5: UUUUVVVVVVVVVV (14 dígitos) - posições 33-46

  // Extrair campos (removendo dígitos verificadores dos campos 1, 2 e 3)
  const banco = clean.substring(0, 3); // AAA
  const moeda = clean.substring(3, 4); // B
  const campo1Parte = clean.substring(4, 9); // CCCCC (sem o DV)
  const campo2Parte = clean.substring(10, 20); // DDDDDDDDDD (sem o DV)
  const campo3Parte = clean.substring(21, 31); // EEEEEEEEEE (sem o DV)
  const dvGeral = clean.substring(32, 33); // K
  const fatorVencimento = clean.substring(33, 37); // UUUU
  const valor = clean.substring(37, 47); // VVVVVVVVVV

  // Montar código de barras: AAABKUUUUVVVVVVVVVV + Campo Livre (25 dígitos)
  const campoLivre = campo1Parte + campo2Parte + campo3Parte;
  const codigoBarras = banco + moeda + dvGeral + fatorVencimento + valor + campoLivre;

  return codigoBarras;
}

/**
 * Interpreta dados de um código de barras de boleto bancário
 * Baseado nas especificações FEBRABAN
 */
export function parseBoletoBarcode(input: string): BoletoData {
  const errors: string[] = [];
  let isValid = true;

  console.log("🔍 Iniciando análise do boleto:", input);

  // Remover formatação e manter apenas números
  const cleanInput = input.replace(/\D/g, "");
  console.log("🧹 Código limpo:", cleanInput);

  let cleanBarcode: string;

  // Detectar se é linha digitável (47 dígitos) ou código de barras (44 dígitos)
  if (cleanInput.length === 47) {
    console.log("📋 Detectado: Linha digitável (47 dígitos)");
    try {
      cleanBarcode = digitableLineToBarcode(cleanInput);
      console.log("🔄 Convertido para código de barras:", cleanBarcode);
    } catch (convertError) {
      const errorMessage = convertError instanceof Error ? convertError.message : String(convertError);
      const error = `Erro ao converter linha digitável: ${errorMessage}`;
      console.log("❌", error);
      return {
        barcode: cleanInput,
        amount: 0,
        dueDate: null,
        bankCode: "",
        documentNumber: "",
        isValid: false,
        errors: [error],
      };
    }
  } else if (cleanInput.length === 44) {
    console.log("📊 Detectado: Código de barras (44 dígitos)");
    cleanBarcode = cleanInput;
  } else {
    const error = `Código deve ter 44 dígitos (código de barras) ou 47 dígitos (linha digitável). Encontrados: ${cleanInput.length}`;
    console.log("❌", error);
    return {
      barcode: cleanInput,
      amount: 0,
      dueDate: null,
      bankCode: "",
      documentNumber: "",
      isValid: false,
      errors: [error],
    };
  }

  const result: BoletoData = {
    barcode: cleanBarcode,
    amount: 0,
    dueDate: null,
    bankCode: "",
    documentNumber: "",
    isValid: false,
    errors,
  };

  try {
    // 🔧 POSIÇÕES CORRETAS SEGUNDO FEBRABAN:
    // Posições 01-03: Código do banco
    result.bankCode = cleanBarcode.substring(0, 3);
    console.log("🏦 Código do banco:", result.bankCode);

    // Posição 04: Código da moeda (9 para Real)
    const currencyCode = cleanBarcode.substring(3, 4);
    console.log("💱 Código da moeda:", currencyCode);
    if (currencyCode !== "9") {
      const error = "Código de moeda inválido. Esperado: 9 (Real)";
      console.log("❌", error);
      errors.push(error);
      isValid = false;
    }

    // Posição 05: Dígito verificador geral
    const checkDigit = cleanBarcode.substring(4, 5);
    console.log("🔢 Dígito verificador:", checkDigit);

    // Posições 06-09: Fator de vencimento (dias desde 07/10/1997)
    const dueFactor = parseInt(cleanBarcode.substring(5, 9));
    console.log("📅 Fator de vencimento:", dueFactor);
    if (dueFactor > 0) {
      let dueDate: Date;

      if (dueFactor >= 1000 && dueFactor <= 9999) {
        // Novo ciclo: a partir de 22/02/2025 (fatores 1000 a 9999)
        // O fator 1000 corresponde a 22/02/2025
        const newBaseDate = new Date(2025, 1, 22); // 22/02/2025 (mês 1 = fevereiro)
        dueDate = new Date(newBaseDate);
        dueDate.setDate(dueDate.getDate() + (dueFactor - 1000));
        console.log("📅 Usando novo ciclo (2025+)");
      } else if (dueFactor >= 1 && dueFactor <= 999) {
        // Ciclo original final: 07/10/1997 a 21/02/2025 (fatores 0001 a 9999)
        // Mas fatores baixos (1-999) indicam boletos muito antigos ou erro
        const baseDate = new Date(1997, 9, 7); // 07/10/1997
        dueDate = new Date(baseDate);
        dueDate.setDate(dueDate.getDate() + dueFactor);
        console.log("📅 Usando ciclo original (1997-2025) - fator baixo");
      } else {
        // Fator muito alto - provavelmente erro
        const baseDate = new Date(1997, 9, 7); // 07/10/1997
        dueDate = new Date(baseDate);
        dueDate.setDate(dueDate.getDate() + dueFactor);
        console.log("📅 Usando ciclo original (1997-2025) - fator alto");
      }

      result.dueDate = dueDate;
      console.log("📅 Data de vencimento calculada:", dueDate.toLocaleDateString("pt-BR"));

      // Verificar se a data não é muito antiga ou muito futura
      const now = new Date();
      const tenYearsAgo = new Date();
      tenYearsAgo.setFullYear(now.getFullYear() - 10);
      const fiveYearsLater = new Date();
      fiveYearsLater.setFullYear(now.getFullYear() + 5);

      if (dueDate < tenYearsAgo) {
        const warning = "Data de vencimento muito antiga. Verifique o código.";
        console.log("⚠️", warning);
        // Não adiciona como erro crítico - pode ser boleto vencido mas válido
      } else if (dueDate > fiveYearsLater) {
        const warning = "Data de vencimento muito distante. Verifique o código.";
        console.log("⚠️", warning);
        // Não adiciona como erro crítico
      }
    } else if (dueFactor !== 0) {
      const error = "Fator de vencimento inválido";
      console.log("❌", error);
      errors.push(error);
    }

    // Posições 10-19: Valor do título (em centavos)
    const valueInCents = parseInt(cleanBarcode.substring(9, 19));
    result.amount = valueInCents / 100;
    console.log("💰 Valor em centavos:", valueInCents, "→ R$", result.amount.toFixed(2));

    if (result.amount < 0) {
      const error = "Valor do boleto não pode ser negativo";
      console.log("❌", error);
      errors.push(error);
      isValid = false;
    }

    // Posições 20-44: Campo livre (25 dígitos)
    const freeField = cleanBarcode.substring(19, 44);
    result.documentNumber = freeField;
    console.log("📄 Campo livre:", freeField);

    // Validação do dígito verificador
    console.log("🔍 Validando dígito verificador...");
    const isCheckDigitValid = validateBoletoCheckDigit(cleanBarcode);
    console.log("✅ Dígito verificador válido:", isCheckDigitValid);

    if (!isCheckDigitValid) {
      const error = "Dígito verificador inválido - código pode estar corrompido";
      console.log("❌", error);
      errors.push(error);
      isValid = false;
    }

    // Determinar informações do banco
    const bankInfo = getBankInfo(result.bankCode);
    if (bankInfo) {
      result.recipientName = bankInfo.name;
      console.log("🏦 Banco identificado:", bankInfo.name);
    } else {
      // Não é erro crítico, mas avisa
      const warning = `Banco não reconhecido: ${result.bankCode}`;
      console.log("⚠️", warning);
      errors.push(warning);
    }

    // Validações adicionais
    if (result.amount > 1000000) {
      const error = "Valor muito alto - verifique se o código está correto";
      console.log("⚠️", error);
      errors.push(error);
    }
  } catch (parseError) {
    const error = "Erro ao processar código de barras - formato inválido";
    console.log("❌", error, parseError);
    errors.push(error);
    isValid = false;
  }

  result.isValid = isValid && errors.length === 0;
  result.errors = errors;

  console.log("📋 Resultado final:", {
    isValid: result.isValid,
    amount: result.amount,
    bankCode: result.bankCode,
    errors: result.errors,
  });

  return result;
}

/**
 * Valida o dígito verificador do boleto (algoritmo módulo 11)
 */
function validateBoletoCheckDigit(barcode: string): boolean {
  try {
    const checkDigit = parseInt(barcode.substring(4, 5));
    const sequence = barcode.substring(0, 4) + barcode.substring(5);

    let sum = 0;
    let multiplier = 2;

    // Calcular da direita para esquerda
    for (let i = sequence.length - 1; i >= 0; i--) {
      sum += parseInt(sequence[i]) * multiplier;
      multiplier = multiplier === 9 ? 2 : multiplier + 1;
    }

    const remainder = sum % 11;
    const calculatedDigit = remainder < 2 ? 0 : 11 - remainder;

    return calculatedDigit === checkDigit;
  } catch {
    return false;
  }
}

/**
 * Retorna informações do banco baseado no código
 * Códigos baseados no Banco Central do Brasil
 */
function getBankInfo(bankCode: string): { name: string; code: string } | null {
  const banks: Record<string, { name: string; code: string }> = {
    "001": { name: "Banco do Brasil", code: "001" },
    "003": { name: "Banco da Amazônia", code: "003" },
    "004": { name: "Banco do Nordeste", code: "004" },
    "104": { name: "Caixa Econômica Federal", code: "104" },
    "237": { name: "Bradesco", code: "237" },
    "341": { name: "Itaú Unibanco", code: "341" },
    "033": { name: "Santander", code: "033" },
    "260": { name: "Nu Pagamentos (Nubank)", code: "260" },
    "077": { name: "Banco Inter", code: "077" },
    "212": { name: "Banco Original", code: "212" },
    "290": { name: "PagSeguro", code: "290" },
    "336": { name: "C6 Bank", code: "336" },
    "403": { name: "Cora", code: "403" },
    "422": { name: "Banco Safra", code: "422" },
    "633": { name: "Banco Rendimento", code: "633" },
    "070": { name: "BRB - Banco de Brasília", code: "070" },
    "041": { name: "Banrisul", code: "041" },
    "102": { name: "XP Investimentos", code: "102" },
    "208": { name: "BTG Pactual", code: "208" },
    "218": { name: "Banco BS2", code: "218" },
    "380": { name: "PicPay", code: "380" },
  };

  return banks[bankCode] || null;
}

/**
 * Formata o valor em reais
 */
export function formatCurrency(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

/**
 * Formata a data em formato brasileiro
 */
export function formatDate(date: Date): string {
  return date.toLocaleDateString("pt-BR");
}

/**
 * Valida se um código de barras é válido
 */
export function isValidBoletoBarcode(barcode: string): boolean {
  const parsed = parseBoletoBarcode(barcode);
  return parsed.isValid;
}

// Função de teste para debugar
export function testBoletoParser() {
  console.log("=== TESTE DO PARSER DE BOLETOS ===");

  const testCodes = [
    "00190000090101234567890123456789012345678901", // BB válido
    "34191234567890123456789012345678901234567890", // Itaú
    "23791234567890123456789012345678901234567890", // Bradesco
    "12345678901234567890123456789012345678901234", // Inválido
    "", // Vazio
    "123", // Muito curto
  ];

  testCodes.forEach((code, index) => {
    console.log(`\n--- Teste ${index + 1}: ${code || "(vazio)"} ---`);
    try {
      const result = parseBoletoBarcode(code);
      console.log("✅ Sucesso:", result);
    } catch (error) {
      console.log("❌ Erro:", error);
    }
  });
}

// Disponibilizar no window para teste no console
if (typeof window !== "undefined") {
  (window as any).testBoletoParser = testBoletoParser;
  (window as any).parseBoletoBarcode = parseBoletoBarcode;
}
