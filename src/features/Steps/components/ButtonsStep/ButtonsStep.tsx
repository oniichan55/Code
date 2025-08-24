import { ArrowLeft, ArrowRight } from "lucide-react";
import { memo } from "react";
import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";

interface ButtonsStepProps {
  onClickNext?: () => void;
  onClickBack?: () => void;
  disabledBack?: boolean;
  disabledNext?: boolean;
  buttonNext?: React.ReactElement;
  loadingButtonNext?: boolean;
  classNameDivButtonBack?: string;
}

const ButtonsStep = memo(
  ({
    onClickBack,
    onClickNext,
    disabledBack = false,
    buttonNext,
    loadingButtonNext = false,
    classNameDivButtonBack,
  }: ButtonsStepProps) => {
    return (
      <>
        <div className={twMerge("w-min", classNameDivButtonBack)}>
          <Button
            variant="outline"
            disabled={disabledBack}
            onClick={() => onClickBack && onClickBack()}
            className="gap-2 hover:bg-secondary transition-colors text-foreground w-full md:w-auto"
            type="button"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Button>
        </div>
        {buttonNext ? (
          <>{buttonNext}</>
        ) : (
          <div className="w-auto">
            <Button
              onClick={() => onClickNext && onClickNext()}
              className="gap-2 bg-primary hover:bg-primary/90 px-4 w-full sm:w-auto text-primary-foreground"
            >
              {loadingButtonNext && (
                <div className="flex h-full w-full items-center justify-center gap-2">
                  <div
                    className={twMerge(
                      "text-primary-foreground inline-block h-4 w-4 animate-spin rounded-full border-4 border-solid border-current border-e-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]",
                    )}
                    role="status"
                  >
                    <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
                      Loading...
                    </span>
                  </div>
                </div>
              )}
              Próximo
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </>
    );
  },
);

export default ButtonsStep;
