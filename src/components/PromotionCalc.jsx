import { useMemo } from 'react'
import Field from './Field.jsx'
import { calculatePromotion, promotions, BASE_PER_DAY } from '../utils/calculations.js'
import { formatPrice } from '../utils/formatters.js'
import s from './Form.module.css'

export default function PromotionCalc({ values, onChange, onBlur, error }) {
  const total = useMemo(() => calculatePromotion(values, values.days), [values])
  return (
    <fieldset className={s.calc}>
      <legend>Продвижение</legend>
      {promotions.map((p) => (
        <label key={p.key}>
          <input type="checkbox" name={p.key} checked={values[p.key]} onChange={onChange} />{' '}
          {p.label}, {formatPrice(p.perDay)} в день
        </label>
      ))}
      <Field id="days" label="Срок, дней (1–30)" type="number" min="1" max="30" value={values.days} onChange={onChange} onBlur={onBlur} error={error} />
      <div aria-live="polite">
        <p>Размещение ({formatPrice(BASE_PER_DAY)} в день): {formatPrice(total.basePrice)}</p>
        <p>Опции: {formatPrice(total.optionsTotal)}</p>
        <p>Скидка {total.discountPercent}%: −{formatPrice(total.discountAmount)}</p>
        <p><strong>Итого: {formatPrice(total.finalTotal)}</strong></p>
      </div>
    </fieldset>
  )
}
