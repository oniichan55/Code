import {
  formatCardNumber,
  formatCPF,
  formatCurrency,
  formatExpirationDate,
  formatPhone,
  formatRG,
  formatZipCode,
  parseCurrency,
} from "./formats";

describe("Formatting Utilities", () => {
  it("should format CPF correctly", () => {
    expect(formatCPF("12345678900")).toBe("123.456.789-00");
    expect(formatCPF(null)).toBe("");
    expect(formatCPF(undefined)).toBe("");
    expect(formatCPF(""));
  });

  it("should format RG correctly", () => {
    expect(formatRG("123456789")).toBe("123456789");
    expect(formatRG(null)).toBe("");
    expect(formatRG(undefined)).toBe("");
    expect(formatRG(""));
  });

  it("should format ZipCode correctly", () => {
    expect(formatZipCode("19605246")).toBe("19605-246");
    expect(formatZipCode(null)).toBe("");
    expect(formatZipCode(undefined)).toBe("");
    expect(formatZipCode(""));
  });

  it("should format Phone correctly", () => {
    expect(formatPhone("123456789")).toBe("(12) 34567-89");
    expect(formatPhone(null)).toBe("");
    expect(formatPhone(undefined)).toBe("");
    expect(formatPhone(""));
  });

  it("should format CardNumber correctly", () => {
    expect(formatCardNumber("123456789")).toBe("1234 5678 9");
    expect(formatCardNumber(null)).toBe("");
    expect(formatCardNumber(undefined)).toBe("");
    expect(formatCardNumber(""));
  });

  it("should format ExpirationDate correctly", () => {
    expect(formatExpirationDate("1224")).toBe("12/24");
    expect(formatExpirationDate(null)).toBe("");
    expect(formatExpirationDate(undefined)).toBe("");
    expect(formatExpirationDate(""));
  });

  it("should format currency correctly", () => {
    expect(formatCurrency(1234.56)).toBe("R$\u00A01.234,56");
    expect(formatCurrency("123456")).toBe("R$\u00A01.234,56"); // Testando string de centavos
    expect(formatCurrency(0)).toBe("R$ 0,00");
    expect(formatCurrency(null)).toBe("R$ 0,00"); // Ou o fallback desejado
    expect(formatCurrency(undefined)).toBe("R$ 0,00"); // Ou o fallback desejado
    expect(formatCurrency(""));
  });

  it("should parse currency correctly", () => {
    expect(parseCurrency("R$\u00A01.234,56")).toBe(1234.56);
    expect(parseCurrency("R$\u00A00,00")).toBe(0);
    expect(parseCurrency("")).toBe(NaN);
    expect(parseCurrency(null)).toBe(NaN);
    expect(parseCurrency(undefined)).toBe(NaN);
    expect(parseCurrency("")).toBe(NaN);
    expect(parseCurrency(Infinity)).toBe(NaN);
    expect(parseCurrency(Infinity, { invalidAs: "null" })).toBe(null);
    expect(parseCurrency(Infinity, { invalidAs: 0 })).toBe(0);
  });
});
