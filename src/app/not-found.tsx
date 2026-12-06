import Link from "next/link";
import { ui } from "@/lib/styles";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center px-6">
      <div className="text-center">
        <p className={`${ui.mono} text-ash`}>404 / Not found</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-fg">
          This page doesn&apos;t exist.
        </h1>
        <Link href="/" className={`${ui.btnPrimary} ${ui.btnMd} mt-8`}>
          Back to home
        </Link>
      </div>
    </main>
  );
}
