export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-gradient-to-r from-violet-600 to-fuchsia-500">
      <div className="pt-28 sm:pt-36">
        <div className="min-h-[calc(100dvh-7rem)] rounded-t-[2rem] bg-white px-6 py-10 sm:min-h-[calc(100dvh-9rem)] sm:px-0">
          <div className="mx-auto w-full max-w-sm">{children}</div>
        </div>
      </div>
    </div>
  );
}
