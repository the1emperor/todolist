import React, { useState } from 'react'
import searchIcon from '../assets/images/search.svg'
import backIcon from '../assets/images/back.svg'
import closeIcon from '../assets/images/close.svg'

const Navbar = ({search, setSearch}) => {
  
  const [show, setShow] = useState(true)
  
  const reset = () => {
    setSearch('')
    setShow(true)
  }
  
  return (
   <>
    <header className="header">
        <nav className="header__nav">
            {show ? (
                <>
                  <button className="header__nav-lang">Ru</button>
                  <h1 className="header__nav-title">Заметки</h1>
                  <img onClick={() => setShow(false)} src={searchIcon} alt="" className="header__nav-search" />
                </>
            ) : (
                <>
                  <img src={backIcon} alt="" onClick={() => reset()} />
                  <input 
                    placeholder="Поиск..." 
                    type="text" 
                    className="header__nav-input" 
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                  <img  onClick={() => setSearch('')} src={closeIcon} alt="" />
                </>
            )}
           
        </nav>
    </header>
   </>
  )
}

export default Navbar