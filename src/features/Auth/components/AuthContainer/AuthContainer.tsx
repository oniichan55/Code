import { HeaderAuth } from "../HeaderAuth/HeaderAuth";
import { Sidebar } from "../Sidebar/Sidebar";

interface AuthContainerProps {
  children: React.ReactNode;
}

export function AuthContainer({ children }: AuthContainerProps) {
  return (
    <div className="flex">
      <Sidebar />
      <section className="w-full h-screen bg-background text-foreground overflow-y-auto">
        <HeaderAuth />

        <main className="w-full p-4 space-y-6">{children}</main>
      </section>
    </div>
  );
}
