import { queryClient } from "@/provider/TansTackProvider";

import { cn, updateVerifyRegistration, verifyAttributes } from "./utils";

jest.mock("@/provider/TansTackProvider", () => ({
  queryClient: {
    setQueryData: jest.fn(),
  },
}));

const mockedQueryClient = queryClient.setQueryData as jest.Mock;

describe("Util", () => {
  beforeEach(() => {
    mockedQueryClient.mockClear();
  });

  it("should verify attributes", () => {
    const data = { name: "John", age: 30 };
    const attributes = ["name", "age"];
    expect(verifyAttributes(data, attributes)).toBe(false);
  });

  it("should verify attributes", () => {
    const data = { name: "" };
    const attributes = ["name"];
    expect(verifyAttributes(data, attributes)).toBe(true);
  });

  it("should verify cn", () => {
    const cnValue = cn("bg-red-500", "text-white");
    expect(cnValue).toBe("bg-red-500 text-white");
  });

  it("should verify updateVerifyRegistration", () => {
    updateVerifyRegistration("123", 1);

    expect(mockedQueryClient).toHaveBeenCalledTimes(1);
    expect(mockedQueryClient).toHaveBeenCalledWith(["verify-registration", "123"], expect.any(Function));
  });
});
