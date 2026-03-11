"use client";

import "./Header.scss";

interface HeaderProps {
  title: string;
  actions?: React.ReactNode;
}

export function Header({ title, actions }: HeaderProps) {
  return (
    <header className="header">
      <h1 className="header__title">{title}</h1>
      {actions && <div className="header__actions">{actions}</div>}
    </header>
  );
}
