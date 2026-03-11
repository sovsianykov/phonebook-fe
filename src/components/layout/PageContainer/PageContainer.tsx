"use client";

import "./PageContainer.scss";

interface PageContainerProps {
  children: React.ReactNode;
  narrow?: boolean;
}

export function PageContainer({ children, narrow = false }: PageContainerProps) {
  return (
    <main className={`page-container ${narrow ? "page-container--narrow" : ""}`}>
      {children}
    </main>
  );
}
