"use client";

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function PageContainer({ children, className = "" }: PageContainerProps) {
  return (
    <main className={`flex-1 overflow-y-auto p-4 pb-24 md:p-6 md:pb-6 ${className}`}>
      {children}
    </main>
  );
}
