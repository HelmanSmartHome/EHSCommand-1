'use client';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AlertOctagon,
  Bell,
  Bot,
  ClipboardCheck,
  GraduationCap,
  LayoutDashboard,
  ListChecks,
  Megaphone,
  ShieldCheck,
} from 'lucide-react';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard, pageTitle: 'Dashboard' },
  { href: '/sifp', label: 'SIFp Management', icon: AlertOctagon, pageTitle: 'SIFp Management' },
  { href: '/capa', label: 'CAPA', icon: ShieldCheck, pageTitle: 'Corrective & Preventive Actions' },
  { href: '/inspections', label: 'Inspections', icon: ListChecks, pageTitle: 'Inspections & Audits' },
  { href: '/engagements', label: 'Engagements', icon: ClipboardCheck, pageTitle: 'Safety Engagements' },
  { href: '/training', label: 'Training', icon: GraduationCap, pageTitle: 'Training Management' },
  { href: '/communications', label: 'Comms', icon: Megaphone, pageTitle: 'Communications & Reporting' },
  { href: '/ai-tools', label: 'AI Tools', icon: Bot, pageTitle: 'AI Tools Suite' },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const currentNavItem = navItems.find((item) => {
    if (item.href === '/') return pathname === '/';
    return pathname.startsWith(item.href);
  }) || navItems[0];
  
  const title = currentNavItem.pageTitle;

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <ShieldCheck className="h-6 w-6 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-bold text-primary">EHS Command</h1>
              <p className="text-xs text-muted-foreground">Personal Hub</p>
            </div>
          </Link>
        </SidebarHeader>
        <SidebarContent className="p-2">
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={currentNavItem.href === item.href}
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
        <SidebarFooter className="border-t p-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9">
              <AvatarImage
                src="https://picsum.photos/seed/ehs-user/40/40"
                data-ai-hint="person face"
              />
              <AvatarFallback>EHS</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-medium">EHS Engineer</span>
              <span className="text-xs text-muted-foreground">Admin</span>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="md:hidden" />
            <h1 className="truncate text-xl font-semibold">{title}</h1>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative rounded-full">
              <Bell />
              <Badge
                variant="destructive"
                className="absolute -right-1 -top-1 h-4 w-4 shrink-0 justify-center p-0 text-xs"
              >
                3
              </Badge>
              <span className="sr-only">Notifications</span>
            </Button>
            <Avatar className="h-9 w-9">
              <AvatarImage
                src="https://picsum.photos/seed/ehs-user/40/40"
                data-ai-hint="person face"
              />
              <AvatarFallback>EHS</AvatarFallback>
            </Avatar>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-4 sm:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
