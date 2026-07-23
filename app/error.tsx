'use client';

import ServerError from '@/components/common/error/server-error';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <ServerError />;
}
