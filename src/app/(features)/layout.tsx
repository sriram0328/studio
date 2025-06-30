"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  BookText,
  BotMessageSquare,
  FileImage,
  Home,
  LayoutGrid,
  ListTodo,
  Puzzle,
  Sparkles,
  Volume2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const menuItems = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/hyperlocal-content", label: "Hyperlocal Content", icon: BookText },
  { href: "/differentiated-worksheets", label: "Worksheets", icon: LayoutGrid },
  { href: "/knowledge-assistant", label: "Knowledge Assistant", icon: BotMessageSquare },
  { href: "/visual-aid", label: "Visual Aids", icon: FileImage },
  { href: "/lesson-planner", label: "Lesson Planner", icon: ListTodo },
  { href: "/audio-assessment", label: "Audio Assessment", icon: Volume2 },
  { href: "/gamified-learning", label: "Learning Games", icon: Puzzle },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground">
                <Sparkles className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-semibold tracking-tighter font-headline">
              Sahayak.AI
            </h1>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))}
                  tooltip={{
                    children: item.label,
                    side: "right",
                  }}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="md:hidden" />
              {pathname !== '/' && (
                  <Button variant="outline" size="sm" asChild>
                      <Link href="/">
                          <ArrowLeft className="mr-2 h-4 w-4" />
                          Back to Dashboard
                      </Link>
                  </Button>
              )}
            </div>
        </header>
        <main className="p-4 bg-background lg:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
