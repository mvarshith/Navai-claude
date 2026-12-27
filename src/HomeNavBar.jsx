import NavaiLogo from './assets/Navai.png'

function HomeNavBar() {
  return (
    <header className='flex flex-wrap items-center justify-between gap-4 px-[6%] py-3 bg-white border-b border-emerald-100'>
      <img src={NavaiLogo} alt='Navai' className='w-24' />
      <nav className='flex flex-wrap gap-6 text-sm font-semibold'>
        <a href='#categories'>Categories</a>
        <a href='#products'>Products</a>
        <a href='#services'>Services</a>
        <a href='#how'>How it works</a>
      </nav>
      <a href='#chat' className='rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white'>Request Quote</a>
    </header>
  )
}

export default HomeNavBar
