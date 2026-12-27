const ACCESS_KEY = 'a970b7d2-e3a9-4910-84a3-2357dffb1ebc'

async function sendToSales(fields) {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: ACCESS_KEY, ...fields }),
  })
  const result = await response.json()
  if (!result.success) throw new Error(result.message)
}

export default sendToSales
