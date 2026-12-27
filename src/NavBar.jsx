import { useState } from 'react';
import NavaiLogo from './assets/Navai.png';

function NavBar() {
   const [click,setClick] = useState('');

  function onSendButton(){
    console.log(click)
  }
  return (
        <div className='border flex items-center justify-between'>

    <div >
      <img src={NavaiLogo} className='w-24'/>
    </div>

    <div className='border rounded-xl flex gap-4 items-center p-1' >
    <input 
        className='text-sm'
        placeholder='Search product here...'
        value = {click}
        onChange = {(event) => setClick(event.target.value)}
        />
        <i className="fa-solid fa-plus"></i>
        <i className="fa-solid fa-camera"></i>
        <button onClick={onSendButton}>Search</button>
    </div>

    <div className='cursor-pointer border hidden md:flex gap-6 items-center m-4 '>
        <i className="fa-solid fa-right-to-bracket p-1 cursor-pointer border rounded-xl"></i>
        <button className='cursor-pointer border rounded-xl'>BUY/SELL</button>
        <button className='cursor-pointer border rounded-xl'>Request Quote</button>
        <button className='cursor-pointer border rounded-xl'>Call??</button>

    </div>


    <div className='md:hidden'>
        <i className="fa-solid fa-bars"></i>
    </div>

    </div>

  )
}

export default NavBar