'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Bell } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const notifications = [
  {
    title: 'Overdue Action: CA-001',
    description: 'Fix guard on Conveyor #3 is 15 days overdue.',
  },
  {
    title: 'New SIFp Incident',
    description: 'Near miss with forklift in warehouse requires review.',
  },
  {
    title: 'Training Expiring Soon',
    description: "Emily White's Forklift Operator Safety certification expires in 10 days.",
  },
];

export function NotificationsDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative rounded-full">
          <Bell />
          {notifications.length > 0 && (
            <Badge
              variant="destructive"
              className="absolute -right-1 -top-1 h-4 w-4 shrink-0 justify-center p-0 text-xs"
            >
              {notifications.length}
            </Badge>
          )}
          <span className="sr-only">Notifications</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel>Notifications</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {notifications.length > 0 ? (
          notifications.map((notification, index) => (
            <DropdownMenuItem key={index} className="flex flex-col items-start gap-1">
              <div className="font-semibold">{notification.title}</div>
              <div className="text-xs text-muted-foreground">{notification.description}</div>
            </DropdownMenuItem>
          ))
        ) : (
          <div className="p-4 text-center text-sm text-muted-foreground">
            No new notifications
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
