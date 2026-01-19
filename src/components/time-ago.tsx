'use client';

import { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';

export function TimeAgo({ date }: { date: string | Date }) {
  const [timeAgo, setTimeAgo] = useState('');

  useEffect(() => {
    // This will only run on the client, after initial hydration
    setTimeAgo(formatDistanceToNow(new Date(date), { addSuffix: true }));
  }, [date]);

  // Return a placeholder during SSR or if timeAgo is not yet computed
  if (!timeAgo) {
    return null; // Or a loading skeleton
  }

  return <>{timeAgo}</>;
}
