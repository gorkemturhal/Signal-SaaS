import { Suspense } from "react";
import { AppShell } from "@/components/Sidebar";
import { BoardPage } from "@/components/board-page";

export default function Board() {
  return (
    <AppShell>
      <Suspense>
        <BoardPage />
      </Suspense>
    </AppShell>
  );
}
