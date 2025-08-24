interface CardsOperationsRootProps {
  id: string;
  children: React.ReactNode;
}
export function CardsOperationsRoot({ id, children }: CardsOperationsRootProps) {
  return (
    <div
      key={id}
      className="flex items-center justify-between p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
    >
      {children}
    </div>
  );
}
