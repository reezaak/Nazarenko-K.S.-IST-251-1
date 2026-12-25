import s from './Form.module.css'

export default function Field({ id, label, error, as: Tag = 'input', children, ...props }) {
  return (
    <div className={s.field}>
      <label htmlFor={id}>{label}</label>
      <Tag id={id} name={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props}>
        {children}
      </Tag>
      {error && <span id={`${id}-error`} role="alert" className={s.error}>{error}</span>}
    </div>
  )
}
