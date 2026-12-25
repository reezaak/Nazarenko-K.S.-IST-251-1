export default function StatusView({ status, error, onRetry, isEmpty }) {
  if (status === 'idle' || status === 'loading') return <p role="status">Загрузка…</p>
  if (status === 'error') {
    return (
      <div role="alert">
        <p>{error.message}</p>
        <button type="button" onClick={onRetry}>Повторить</button>
      </div>
    )
  }
  if (isEmpty) return <p>Ничего не найдено. Измените поиск или фильтры.</p>
  return null
}
