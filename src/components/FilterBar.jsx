import { categories, statuses } from '../utils/formatters.js'
import s from './FilterBar.module.css'

export default function FilterBar({ filters, onChange, rangeError }) {
  const bind = (name) => ({ name, value: filters[name], onChange: (e) => onChange({ ...filters, [name]: e.target.value }) })
  const range = { type: 'number', min: 0, 'aria-invalid': Boolean(rangeError), 'aria-describedby': rangeError ? 'range-error' : undefined }
  return (
    <section className={s.bar} aria-label="Поиск и фильтры">
      <label>Поиск<input type="search" {...bind('query')} /></label>
      <label>Категория
        <select {...bind('category')}>
          <option value="">Все</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label>Статус
        <select {...bind('status')}>
          <option value="">Любой</option>
          {Object.entries(statuses).map(([key, text]) => <option key={key} value={key}>{text}</option>)}
        </select>
      </label>
      <label>Цена от<input {...range} {...bind('min')} /></label>
      <label>Цена до<input {...range} {...bind('max')} /></label>
      {rangeError && <p id="range-error" role="alert" className={s.error}>{rangeError}</p>}
    </section>
  )
}
