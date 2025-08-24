import { fireEvent, render } from "@testing-library/react";

import { useMobile } from "@/hook/useMobile";
import { useVerifyRegistration } from "@/hook/useVerifyRegistration";
import { api } from "@/lib/axios";
import { useAuth } from "@/provider/AuthProvider";
import { useModalLoanStore } from "@/provider/ModalLoanProvider";

import { HeaderAuth } from "./HeaderAuth";

jest.mock("@/lib/axios");
jest.mock("@/provider/AuthProvider");
jest.mock("@/hook/useVerifyRegistration");
jest.mock("@/provider/ModalLoanProvider");
jest.mock("@/hook/useMobile");

const MOBILE_BREAKPOINT = 768;

const mockedUseAuth = useAuth as jest.Mock;
const mockedUseVerifyRegistration = useVerifyRegistration as jest.Mock;
const mockedUseModalLoanStore = useModalLoanStore as unknown as jest.Mock;
const mockedApi = api as jest.Mocked<typeof api>;
const mockedUseMobile = useMobile as jest.Mock;

export const setupMocks = (isMobileView: boolean) => {
  const newInnerWidth = isMobileView ? MOBILE_BREAKPOINT - 100 : MOBILE_BREAKPOINT + 100; // Ex: 668 para mobile, 868 para desktop

  Object.defineProperty(window, "innerWidth", {
    writable: true,
    configurable: true,
    value: newInnerWidth,
  });

  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: jest.fn().mockImplementation((query) => ({
      matches: window.innerWidth < MOBILE_BREAKPOINT, // Determina 'matches' baseado no innerWidth mockado
      media: query,
      onchange: null,
      addListener: jest.fn(), // Deprecated, mas útil para JSDOM mais antigos
      removeListener: jest.fn(), // Deprecated
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    })),
  });
};

describe("HeaderAuth", () => {
  const mockSetModal = jest.fn(); // Mock for the setModal function from the store
  const mockRefetchVerify = jest.fn(); // Mock for the refetchVerify function
  const mockSetIsOpenUserProfile = jest.fn(); // Mock for the setIsOpenUserProfile function
  const originalMatchMedia = window.matchMedia;
  const originalInnerWidth = Object.getOwnPropertyDescriptor(window, "innerWidth");

  beforeEach(() => {
    jest.clearAllMocks();

    mockedUseAuth.mockReturnValue({
      user: {
        id: "1",
        fullname: "John Doe",
        username: "johndoe@gmail.com",
      },
      verifyRegistration: {
        status: "init",
      },
    });

    mockedUseVerifyRegistration.mockReturnValue({
      refetchVerify: mockRefetchVerify,
    });

    mockedUseModalLoanStore.mockReturnValue({
      modal: false, // Provide an initial state for 'modal'
      setModal: mockSetModal, // Provide the mock function for 'setModal'
      // Add any other state/functions HeaderAuth might get from this store
      isOpenUserProfile: false,
      setIsOpenUserProfile: mockSetIsOpenUserProfile,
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

  it("should render HeaderAuth Desktop", () => {
    const { getByText, getByTestId } = render(<HeaderAuth />);
    expect(getByText("Painel financeiro").innerHTML).toBe("Painel financeiro");
    expect(getByText("Bem vindo de volta! Aqui está sua visão financeira").innerHTML).toBe(
      "Bem vindo de volta! Aqui está sua visão financeira",
    );
    expect(getByText("John Doe").innerHTML).toBe("John Doe");
    expect(getByText("johndoe@gmail.com").innerHTML).toBe("johndoe@gmail.com");

    const userIcon = getByTestId("user-icon");
    expect(userIcon).toBeInTheDocument();
  });

  it("should render SidebarAuthDesktop", () => {
    mockedUseMobile.mockReturnValue(false);
    const { getByTestId, rerender } = render(<HeaderAuth />);
    const userIcon = getByTestId("user-icon");
    expect(userIcon).toBeInTheDocument();

    fireEvent.click(userIcon);
    expect(mockSetIsOpenUserProfile).toHaveBeenCalledWith(true);
    mockedUseModalLoanStore.mockReturnValue({
      isOpenUserProfile: true,
      setIsOpenUserProfile: mockSetIsOpenUserProfile,
      modal: false,
      setModal: mockSetModal,
    });

    rerender(<HeaderAuth />);

    const sidebarAuthDesktop = getByTestId("sidebar-auth-desktop");
    expect(sidebarAuthDesktop).toBeInTheDocument();
  });

  it("should render SidebarAuthMobile", () => {
    mockedUseMobile.mockReturnValue(true);
    const { getByTestId, rerender } = render(<HeaderAuth />);
    const userIcon = getByTestId("user-icon");
    expect(userIcon).toBeInTheDocument();

    fireEvent.click(userIcon);
    expect(mockSetIsOpenUserProfile).toHaveBeenCalledWith(true);
    mockedUseModalLoanStore.mockReturnValue({
      isOpenUserProfile: true,
      setIsOpenUserProfile: mockSetIsOpenUserProfile,
      modal: false,
      setModal: mockSetModal,
    });

    rerender(<HeaderAuth />);

    const sidebarAuth = getByTestId("sidebar-auth");
    expect(sidebarAuth).toBeInTheDocument();
  });

  it("should render HeaderAuth Mobile", () => {
    mockedUseMobile.mockReturnValue(true);
    const { getByTestId } = render(<HeaderAuth />);
    const userIcon = getByTestId("user-icon");
    expect(userIcon).toBeInTheDocument();

    fireEvent.click(userIcon);
    expect(mockSetIsOpenUserProfile).toHaveBeenCalledWith(true);
  });
});
