import "./layout.scss";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="auth-layout">
      <div className="auth-layout__spacer">
        <div className="auth-layout__card">
          <div className="auth-layout__content">{children}</div>
        </div>
      </div>
    </div>
  );
}
