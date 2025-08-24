import { twMerge } from "tailwind-merge";

type LogoSecBankProps = {
  className?: string;
  classNameImg?: string;
  classNameText?: string;
  isShowImg?: boolean;
};
export default function LogoSecBank({ className, classNameImg, classNameText, isShowImg = true }: LogoSecBankProps) {
  return (
    <div className={twMerge("flex items-center gap-0 mb-4", className)}>
      {isShowImg && <img src="/logo.png" alt="Secbank Logo" className={twMerge("w-14 h-10", classNameImg)} />}
      <h2 className={twMerge("text-[var(--color-secbank-primary)] text-2xl font-bold", classNameText)}>
        Sec<span className="text-[var(--color-secbank-secondary)]">Bank</span>
      </h2>
    </div>
  );
}
