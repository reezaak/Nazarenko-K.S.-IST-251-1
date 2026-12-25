export function validatePriceRange(min, max) {
  if ((min !== '' && Number(min) < 0) || (max !== '' && Number(max) < 0)) return 'Цена не может быть отрицательной'
  if (min !== '' && max !== '' && Number(min) > Number(max)) return 'Цена «от» больше цены «до»'
  return ''
}

