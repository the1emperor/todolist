import React from 'react'
import editIcon from '../assets/images/edit.svg'
import deleteIcon from '../assets/images/del.svg'

const NotesItem = ({ note, view, deleteNote, editNote }) => {
    
    let mainItemInfo = `main__item-info ${view ? '' : 'active'}`
    
  return (
   <>
        <div className="main__item">
            {note.edited && <h3>Изменен</h3>}
            <div className={mainItemInfo}>
                <h2 className="main__item-title">{note.title}</h2>
                <span className="main__item-date">{note.date}</span>
            </div>
            <p className="main__item-text">{note.text}</p>
            <div className="main__item-buttons">
                <button onClick={() => editNote(note)} className="main__item-button purple">
                    <img src={editIcon} alt="" />
                    <span>РЕДАКТИРОВАТЬ</span>
                </button>
                <button onClick={() => deleteNote(note.id)} className="main__item-button red">
                    <img src={deleteIcon} alt="" />
                    <span>Удалить</span>
                </button>
            </div>
        </div>
   </>
  )
}

export default NotesItem