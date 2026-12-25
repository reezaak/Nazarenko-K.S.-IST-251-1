import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section>
      <h1>404: страница не найдена</h1>
      <Link to="/">Вернуться на главную</Link>
    </section>
  )
}
