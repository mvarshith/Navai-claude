import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import FrontPage from './FrontPage'
import NavBar from './NavBar'
import ProductList from './ProductList'

function ProductsPage() {
  return (
    <div>
      <NavBar />
      <Link to='/' className='inline-block p-4 text-emerald-800'>← Back to home</Link>
      <ProductList />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<FrontPage />} />
        <Route path='/products' element={<ProductsPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
