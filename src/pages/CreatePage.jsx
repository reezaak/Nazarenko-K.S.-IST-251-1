import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Field from '../components/Field.jsx'
import PromotionCalc from '../components/PromotionCalc.jsx'
import { useAdsContext } from '../context/AdsContext.jsx'
import { validateAd, DESCRIPTION_LIMIT } from '../utils/validators.js'
import { categories, statuses } from '../utils/formatters.js'
import s from '../components/Form.module.css'

const empty = { title: '', category: '', price: '', city: '', image: '', description: '', status: 'active', highlight: false, top: false, vip: false, days: '7' }

function AdForm({ ad }) {
  const navigate = useNavigate()
  const { saveAd } = useAdsContext()
  const [values, setValues] = useState(() =>
    ad ? { ...empty, ...ad, ...ad.promotionOptions, price: String(ad.price) } : empty)
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const errors = validateAd(values)
  const length = values.description.length

  const change = ({ target }) =>
    setValues((v) => ({ ...v, [target.name]: target.type === 'checkbox' ? target.checked : target.value }))
  const blur = ({ target }) => setTouched((t) => ({ ...t, [target.name]: true }))
  const shown = (name) => (touched[name] || submitted ? errors[name] : undefined)
  const bind = (id) => ({ id, value: values[id], onChange: change, onBlur: blur, error: shown(id) })

  function submit(event) {
    event.preventDefault()
    setSubmitted(true)
    if (Object.keys(errors).length) return
    const id = ad?.id ?? `own-${crypto.randomUUID()}`
    const { title, category, price, city, image, description, status, highlight, top, vip, days } = values
    saveAd({
      id, title: title.trim(), category, price: Number(price), city: city.trim(), image, description: description.trim(),
      status, isOwn: true, promotionOptions: { highlight, top, vip, days },
    })
    navigate(`/ad/${id}`)
  }

  return (
    <form className={s.form} noValidate onSubmit={submit}>
      <h1>{ad ? 'Редактирование объявления' : 'Новое объявление'}</h1>
      <Field label="Название" maxLength={80} {...bind('title')} />
      <Field label="Категория" as="select" {...bind('category')}>
        <option value="">Выберите</option>
        {categories.map((c) => <option key={c}>{c}</option>)}
      </Field>
      <Field label="Цена, ₽" type="number" min="0" {...bind('price')} />
      <Field label="Город" {...bind('city')} />
      <Field label="Статус" as="select" {...bind('status')}>
        {Object.entries(statuses).map(([key, text]) => <option key={key} value={key}>{text}</option>)}
      </Field>
      <Field label="Ссылка на фото (необязательно)" type="url" {...bind('image')} />
      <Field label="Описание" as="textarea" rows={5} {...bind('description')} />
      <p className={length > DESCRIPTION_LIMIT ? s.error : undefined} role="status">
        {length} / {DESCRIPTION_LIMIT}
        {length > DESCRIPTION_LIMIT && '. Описание длиннее рекомендуемого, сократите его'}
      </p>
      <PromotionCalc values={values} onChange={change} onBlur={blur} error={shown('days')} />
      <button type="submit">{ad ? 'Сохранить' : 'Опубликовать'}</button>
    </form>
  )
}

export default function CreatePage() {
  const [params] = useSearchParams()
  const { own } = useAdsContext()
  const ad = own.find((item) => item.id === params.get('edit'))
  // key сбрасывает форму при переходе от правки к созданию
  return <AdForm key={ad?.id ?? 'new'} ad={ad} />
}
