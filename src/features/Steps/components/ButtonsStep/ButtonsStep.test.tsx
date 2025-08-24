import { fireEvent, render } from "@testing-library/react";

import { Button } from "@/components/ui/button";

import ButtonsStep from "./ButtonsStep";

describe("ButtonsStep", () => {
  it("should render", () => {
    const { getByText } = render(<ButtonsStep loadingButtonNext={true} />);

    expect(getByText("Voltar")).toBeInTheDocument();
    expect(getByText("Próximo")).toBeInTheDocument();
  });

  it("should render button next", () => {
    const { getByText } = render(<ButtonsStep buttonNext={<Button>Avançar</Button>} />);

    expect(getByText("Avançar")).toBeInTheDocument();
  });

  it("should render click button next", () => {
    const onClickNext = jest.fn();
    const { getByText } = render(<ButtonsStep loadingButtonNext={true} onClickNext={onClickNext} />);

    expect(getByText("Próximo")).toBeInTheDocument();

    fireEvent.click(getByText("Próximo"));

    expect(onClickNext).toHaveBeenCalledTimes(1);
  });

  it("should render click button back", () => {
    const onClickBack = jest.fn();
    const { getByText } = render(<ButtonsStep onClickBack={onClickBack} />);

    expect(getByText("Voltar")).toBeInTheDocument();

    fireEvent.click(getByText("Voltar"));

    expect(onClickBack).toHaveBeenCalledTimes(1);
  });
});
