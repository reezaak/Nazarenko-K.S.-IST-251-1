export function validatePriceRange(min, max) {
  if ((min !== '' && Number(min) < 0) || (max !== '' && Number(max) < 0)) return 'Цена не может быть отрицательной'
  if (min !== '' && max !== '' && Number(min) > Number(max)) return 'Цена «от» больше цены «до»'
  return ''
}

export const DESCRIPTION_LIMIT = 300

export function validateAd(values) {
  const errors = {}
  if (values.title.trim().length < 5) errors.title = 'Название: не меньше 5 символов'
  if (!values.category) errors.category = 'Выберите категорию'
  if (values.price === '' || !(Number(values.price) >= 0)) errors.price = 'Укажите цену от 0'
  if (values.city.trim().length < 2) errors.city = 'Укажите город'
  if (values.image && !/^(https?:\/\/|data:image\/)/.test(values.image)) errors.image = 'Ссылка должна начинаться с http:// или https://'
  if (values.description.trim().length < 10) errors.description = 'Описание: не меньше 10 символов'
  const days = Number(values.days)
  if (!Number.isInteger(days) || days < 1 || days > 30) errors.days = 'Срок: целое число от 1 до 30'
  return errors
}
