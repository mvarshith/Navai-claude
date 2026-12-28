import products from '../CLothing_scarped_Data(1).json'

// "T-Shirts", "t shirt" and "tshirt" all become "tshirt"
function toWords(text) {
  return text
    .toLowerCase()
    // joins "t shirt" and the typo "t shit" into one word
    .replace(/\bt[\s-]+(?=sh)/g, 't')
    .replace(/['’]/g, '')
    .split(/[^a-z]+/)
    .filter(Boolean)
    .map((word) => word.replace(/s$/, ''))
}

const knownWords = new Set(products.flatMap((item) => toWords(item.product_name)))

// Real words that are one letter away from a product word
const otherProducts = ['short', 'skirt']

// True when the words differ by one missing, extra or wrong letter
function isClose(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  const skipA = a.length >= b.length ? 1 : 0
  const skipB = b.length >= a.length ? 1 : 0
  return a.slice(i + skipA) === b.slice(i + skipB)
}

// Fixes a small typo, for example "hodie" becomes "hoodie"
function correct(word) {
  if (knownWords.has(word) || word.length < 4 || otherProducts.includes(word)) return word
  return [...knownWords].find((known) => known.length >= 5 && isClose(word, known)) ?? word
}

// Removes the fabric, so "Linen Kids T-Shirt" becomes "Kids T-Shirt"
export function typeOf(item) {
  return item.product_name.replace(/^(Printed )?(Cotton Blend|Cotton|Linen|Polyester|Rayon|Khadi|Denim) /, '')
}

export function findProducts(query) {
  const wanted = toWords(query).map(correct).filter((word) => knownWords.has(word))
  if (wanted.length === 0) return []
  return products.filter((item) => {
    const words = toWords(item.product_name)
    return wanted.every((word) => words.includes(word))
  })
}
