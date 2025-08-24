import { fireEvent, render } from "@testing-library/react";
import { BrowserRouter } from "react-router";

import { useLogoutAuth } from "@/features/Steps/hook/useLogoutAuth";
import { api } from "@/lib/axios";
import { useAuth } from "@/provider/AuthProvider";
import { TanstackProvider } from "@/provider/TansTackProvider";

import { Sidebar } from "./Sidebar";

const mockedNavigate = jest.fn();
const mockedApi = api as jest.Mocked<typeof api>;
const mockedLogoutAuth = useLogoutAuth as jest.Mock;
const mockedAuth = useAuth as jest.Mock;

jest.mock("@/lib/axios");
jest.mock("react-router", () => ({
  ...jest.requireActual("react-router"),
  useNavigate: () => mockedNavigate,
}));
jest.mock("@/hook/useLogoutAuth");
jest.mock("@/provider/AuthProvider");

describe("Sidebar", () => {
  beforeAll(() => {
    jest.clearAllMocks();

    mockedApi.get = jest.fn();
    mockedLogoutAuth.mockReturnValue({
      mutateLogout: jest.fn(),
      isLoadingLogout: false,
      dataLogout: {
        data: {
          message: "Logout successful",
        },
      },
    });

    mockedAuth.mockReturnValue({
      logout: jest.fn(),
    });
  });

  it("should render Sidebar", () => {
    const { getByText, getAllByText } = render(
      <BrowserRouter>
        <TanstackProvider>
          <Sidebar />
        </TanstackProvider>
      </BrowserRouter>,
    );

    expect(getAllByText("Secbank")[0].innerHTML).toBe("Secbank");
    expect(getByText("Dashboard").innerHTML).toBe("Dashboard");
    expect(getByText("Empréstimos").innerHTML).toBe("Empréstimos");
  });

  it("should render Sidebar collapsed", () => {
    const { getByTestId } = render(
      <BrowserRouter>
        <TanstackProvider>
          <Sidebar />
        </TanstackProvider>
      </BrowserRouter>,
    );

    const toggleSidebarButton = getByTestId("toggle-sidebar");
    expect(toggleSidebarButton).toBeInTheDocument();

    fireEvent.click(toggleSidebarButton);
    expect(toggleSidebarButton).toHaveAttribute("aria-label", "Expandir menu");

    fireEvent.click(toggleSidebarButton);
    expect(toggleSidebarButton).toHaveAttribute("aria-label", "Recolher menu");
  });

  it("should render Sidebar mobile", () => {
    const { getByTestId } = render(
      <BrowserRouter>
        <TanstackProvider>
          <Sidebar />
        </TanstackProvider>
      </BrowserRouter>,
    );

    const toggleSidebarButton = getByTestId("toggle-sidebar-mobile");
    expect(toggleSidebarButton).toBeInTheDocument();

    const closeSidebarButton = getByTestId("close-sidebar-mobile");
    expect(closeSidebarButton).toBeInTheDocument();

    fireEvent.click(toggleSidebarButton);
    expect(toggleSidebarButton).toHaveAttribute("aria-label", "Abrir menu");

    fireEvent.click(closeSidebarButton);
    expect(closeSidebarButton).toHaveAttribute("aria-label", "Fechar menu");
  });

  it("should render Sidebar logout", () => {
    const { getByTestId } = render(
      <BrowserRouter>
        <TanstackProvider>
          <Sidebar />
        </TanstackProvider>
      </BrowserRouter>,
    );

    const logoutButton = getByTestId("logout-button");
    expect(logoutButton).toBeInTheDocument();

    fireEvent.click(logoutButton);
    expect(logoutButton).toHaveAttribute("aria-label", "Sair");

    expect(mockedLogoutAuth.mock.results[0].value.mutateLogout).toHaveBeenCalledTimes(1);
  });

  it("should execute catch block in Sidebar if auth.logout throws", () => {
    const consoleErrorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
    const MOCK_ERROR_MESSAGE = "Falha no logout do AuthProvider";

    const specificAuthLogoutMock = jest.fn(() => {
      throw new Error(MOCK_ERROR_MESSAGE);
    });
    mockedAuth.mockReturnValue({
      logout: specificAuthLogoutMock,
    });

    const specificMutateLogoutMock = jest.fn();
    mockedLogoutAuth.mockReturnValue({
      mutateLogout: specificMutateLogoutMock,
      isLoadingLogout: false,
      dataLogout: { data: { message: "Success" } },
    });

    const { getByTestId } = render(
      <BrowserRouter>
        <TanstackProvider>
          <Sidebar />
        </TanstackProvider>
      </BrowserRouter>,
    );

    const logoutButton = getByTestId("logout-button");
    fireEvent.click(logoutButton);

    expect(specificAuthLogoutMock).toHaveBeenCalledTimes(1);
    expect(specificMutateLogoutMock).not.toHaveBeenCalled();

    expect(consoleErrorSpy).toHaveBeenCalledWith("Error during logout:", expect.any(Error));
    expect(consoleErrorSpy.mock.calls[0][1].message).toBe(MOCK_ERROR_MESSAGE);

    consoleErrorSpy.mockRestore();
  });

  it("should execute useEffect in Sidebar", () => {
    const { getByTestId } = render(
      <BrowserRouter>
        <TanstackProvider>
          <Sidebar />
        </TanstackProvider>
      </BrowserRouter>,
    );

    const toggleSidebarButton = getByTestId("toggle-sidebar-mobile");
    fireEvent.click(toggleSidebarButton);

    const sidebarNavigation = getByTestId("sidebar-navigation");
    expect(sidebarNavigation).toHaveAttribute("aria-expanded", "true");

    fireEvent.mouseDown(document.body);
    expect(sidebarNavigation).toHaveAttribute("aria-expanded", "false");
  });
});
