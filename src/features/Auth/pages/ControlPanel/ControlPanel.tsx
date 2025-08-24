import { ArrowLeftFromLine, BarChart, CreditCard, FileText, KeyRound, Users } from "lucide-react";
import { lazy, Suspense, useState } from "react";
import { Link } from "react-router";

import { Loading } from "@/components/Loading/Loading";
//import { ModeToggle } from "@/components/ModeToggle/ModeToggle";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMobile } from "@/hook/useMobile";
import { useAuth } from "@/provider/AuthProvider";

import { SidebarControlPanel } from "./SidebarControlPanel";

const UsersPanelLazy = lazy(() => import("./UsersPanel"));
const ResetPasswordPanelLazy = lazy(() => import("./ResetPasswordPanel"));
const ReportsPanelLazy = lazy(() => import("./ReportsPanel/ReportsPanel"));
const LogsPanelLazy = lazy(() => import("./LogsPanel"));
const CardsPanelLazy = lazy(() => import("./CardsPanel"));

export type Role = "ROLE_USER" | "ROLE_ADMIN";

export interface TabItem {
  value: string;
  icon: React.ElementType;
  label: string;
  headerText: string;
  role: Role[];
  content: React.ReactNode;
}

const tabsData: TabItem[] = [
  {
    value: "users",
    label: "Usuários",
    headerText: "Usuários",
    role: ["ROLE_ADMIN"],
    icon: Users,
    content: <UsersPanelLazy />,
  },
  {
    value: "cards",
    label: "Cartões",
    headerText: "Meus Cartões",
    role: ["ROLE_USER", "ROLE_ADMIN"],
    icon: CreditCard,
    content: <CardsPanelLazy />,
  },
  {
    value: "reset-password",
    label: "Redefinir Senha",
    headerText: "Redefinir Senha",
    role: ["ROLE_USER", "ROLE_ADMIN"],
    icon: KeyRound,
    content: <ResetPasswordPanelLazy />,
  },
  {
    value: "reports",
    label: "Relatórios",
    headerText: "Relatórios",
    icon: BarChart,
    role: ["ROLE_ADMIN"],
    content: <ReportsPanelLazy />,
  },
  {
    value: "logs",
    label: "Logs",
    headerText: "Logs",
    icon: FileText,
    role: ["ROLE_ADMIN"],
    content: <LogsPanelLazy />,
  },
];

export default function ControlPanel() {
  const isMobile = useMobile();
  const { user } = useAuth();
  const tabsDataFilterRole = tabsData.filter((tab) => tab.role.includes(user?.role as Role));
  const [currentTab, setCurrentTab] = useState(tabsDataFilterRole[0].value);
  const [headerTitle, setHeaderTitle] = useState(tabsDataFilterRole[0].headerText);

  function handleTabChange(value: string) {
    setCurrentTab(value);
    const selectedTab = tabsData.find((tab) => tab.value === value);
    if (selectedTab) {
      setHeaderTitle(selectedTab.headerText);
    }
  }

  return (
    <>
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-sidebar px-4 sm:px-6">
        <div className="flex items-center gap-1">
          <SidebarControlPanel handleTabChange={handleTabChange} tabsData={tabsDataFilterRole} />

          <h1 className="text-lg md:text-2xl font-bold text-foreground">{headerTitle}</h1>
        </div>

        <div className="flex items-center gap-3">
          {/*<ModeToggle />*/}

          <Button variant="outline" size="icon" className="w-auto px-3" asChild>
            <Link to="/auth/dashboard">
              <span>Voltar</span>
              <ArrowLeftFromLine className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </header>

      <Tabs
        className="fixed w-full flex-row flex gap-0 h-[calc(100vh_-_64px)] bg-background"
        value={currentTab}
        onValueChange={handleTabChange}
      >
        {!isMobile ? (
          <TabsList className="h-full w-64 flex flex-col items-start justify-start rounded-none px-2 gap-2 py-4 bg-sidebar border-r border-r-border">
            {tabsDataFilterRole.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="w-full h-auto flex items-center justify-start gap-2 py-2 px-4 cursor-pointer text-base text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[state=active]:bg-sidebar-primary data-[state=active]:text-sidebar-primary-foreground data-[state=active]:shadow-sm"
              >
                <tab.icon className="!w-5 !h-5" />
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        ) : (
          <TabsList className="fixed bottom-0 left-0 right-0 z-50 w-full h-auto flex items-center justify-between px-2 py-2 bg-background border-t border-t-border rounded-none">
            {tabsDataFilterRole.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="h-full flex flex-col items-center justify-center p-2 cursor-pointer text-xs gap-1 text-muted-foreground hover:text-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full"
              >
                <tab.icon className="!w-5 !h-5" />
              </TabsTrigger>
            ))}
          </TabsList>
        )}

        <Card className={`w-full h-full bg-transparent border-none`}>
          {tabsDataFilterRole.map((tab) => (
            <TabsContent key={tab.value} value={tab.value} className="h-full flex flex-col gap-4 px-6 overflow-y-auto">
              <Suspense fallback={<Loading />}>{tab.content}</Suspense>
            </TabsContent>
          ))}
        </Card>
      </Tabs>
    </>
  );
}
