import React, { useState } from 'react'
import listIcon from '../assets/images/list.svg'
import gridIcon from '../assets/images/grid.svg'
import NotesItem from "./NotesItem"

const Notes = ({notes, deleteNote, editNote}) => {
    
    const [view, setView] = useState(true)
    let imgIcon = view ? listIcon : gridIcon
    let spanText = view ? 'Список' : 'Сетка'
    
    let mainList = `main__list ${view ? '' : 'active'}`
    
  return (
   <>
    <main className="main">
        <div className="container">
            <div className="main__top">
                <h2 className="main__top-title">
                    {notes.length > 0 ? 'Все заметки' : 'Нет заметок'}
                </h2>
                <button onClick={() => setView(!view)} className="main__top-btn">
                    <img src={imgIcon} alt="" />
                    <span>{spanText}</span>
                </button>
            </div>
            <div className={mainList}>
                {notes.map((note,i) => (
                    <NotesItem
                        editNote={editNote}
                        deleteNote={deleteNote}
                        key={note.id}
                        note={note}
                        view={view}
                    />
                ))}
               
            </div>
        </div>
    </main>
   </>
  )
}

export default Notes