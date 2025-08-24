import dayjs from "dayjs";

interface CardsOperationsDateProps {
  date: string;
}

export function CardsOperationsDate({ date }: CardsOperationsDateProps) {
  return <h3 className="font-medium text-[14px]">{dayjs(date).format("DD/MM/YYYY")}</h3>;
}
