"use client";

import { RouteError } from "@/components/states";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <RouteError reset={reset} digest={error.digest} />;
}
