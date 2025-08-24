import { render } from "@testing-library/react";
import { BrowserRouter } from "react-router";

import { useMobile } from "@/hook/useMobile";
import { api } from "@/lib/axios";
import { useAuth } from "@/provider/AuthProvider";
import { TanstackProvider } from "@/provider/TansTackProvider";

import { setupMocks } from "../HeaderAuth/Header.test";
import { AuthContainer } from "./AuthContainer";

jest.mock("@/lib/axios");
jest.mock("@/provider/AuthProvider");
jest.mock("@/hook/useMobile");

const mockedUseAuth = useAuth as jest.Mock;
const mockedApi = api as jest.Mocked<typeof api>;
const mockedUseMobile = useMobile as jest.Mock;

describe("AuthContainer", () => {
  const originalMatchMedia = window.matchMedia;
  const originalInnerWidth = Object.getOwnPropertyDescriptor(window, "innerWidth");

  beforeAll(() => {
    jest.clearAllMocks();

    mockedUseAuth.mockReturnValue({
      user: {
        id: "1",
        fullname: "John Doe",
        username: "johndoe@gmail.com",
      },
    });
    mockedApi.get = jest.fn();
    mockedUseMobile.mockReturnValue(false);
    setupMocks(false);
  });

  afterAll(() => {
    Object.defineProperty(window, "matchMedia", { value: originalMatchMedia, writable: true });
    if (originalInnerWidth) {
      Object.defineProperty(window, "innerWidth", originalInnerWidth);
    }
  });

  it("should render AuthContainer", () => {
    const { getByText, getAllByText } = render(
      <BrowserRouter>
        <TanstackProvider>
          <AuthContainer>
            <div className="">Teste</div>
          </AuthContainer>
        </TanstackProvider>
      </BrowserRouter>,
    );

    expect(getAllByText("Secbank")[0].innerHTML).toBe("Secbank");
    expect(getByText("Dashboard").innerHTML).toBe("Dashboard");
    expect(getByText("Empréstimos").innerHTML).toBe("Empréstimos");
    expect(getByText("John Doe").innerHTML).toBe("John Doe");
    expect(getByText("johndoe@gmail.com").innerHTML).toBe("johndoe@gmail.com");
    expect(getByText("Teste").innerHTML).toBe("Teste");
  });
});
