import products from '../CLothing_scarped_Data(1).json'

// "T-Shirts", "t shirt" and "tshirt" all become "tshirt"
function toWords(text) {
  return text
    .toLowerCase()
    .replace(/t[\s-]*shirt/g, 'tshirt')
    .replace(/['’]/g, '')
    .split(/[^a-z]+/)
    .filter(Boolean)
    .map((word) => word.replace(/s$/, ''))
}

const knownWords = new Set(products.flatMap((item) => toWords(item.product_name)))

// Removes the fabric, so "Linen Kids T-Shirt" becomes "Kids T-Shirt"
export function typeOf(item) {
  return item.product_name.replace(/^(Printed )?(Cotton Blend|Cotton|Linen|Polyester|Rayon|Khadi|Denim) /, '')
}

export function findProducts(query) {
  const wanted = toWords(query).filter((word) => knownWords.has(word))
  if (wanted.length === 0) return []
  return products.filter((item) => {
    const words = toWords(item.product_name)
    return wanted.every((word) => words.includes(word))
  })
}
