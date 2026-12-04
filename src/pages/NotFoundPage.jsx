import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="state state--empty">
      <h2 className="page-title">404 — страница не найдена</h2>
      <p>Такого адреса в приложении нет.</p>
      <Link className="action-button" to="/">
        На главную
      </Link>
    </div>
  );
}
