import React, { useState } from 'react'
import { v4 } from "uuid"
import {  toast } from 'react-toastify';

const Modal = ({ close, addOrChangeHandler, isEdit, currentNote }) => {
    
    const [title, setTitle] = useState(currentNote ? currentNote.title : '')
    const [text, setText] = useState(currentNote ? currentNote.text : '')
    
    
    const addOrChange = () => {
        if(title.length > 2 && text.length > 2) {
            const note = {
                id: currentNote ? currentNote.id : v4(),
                title: title,
                text: text,
                date: new Date().toLocaleDateString(),
                edited: currentNote ? true : false
            }
            addOrChangeHandler(note)
            close()
            toast.success('Заметка добавлена', {
                position: 'top-right',
                autoClose: 2000
            })
        }else {
            toast.error('Минимум 3 символа',{
                position: 'top-right',
                autoClose: 2000
            })
        }
        
    }
    
  return (
    <>
        <div className="modal" onClick={() => close()}>
            <div className="modal__box" onClick={(event) => event.stopPropagation()}>
                <h2 className="modal__title">
                    {isEdit ? 'Изменить заметку' : 'Добавить заметку'}
                </h2>
                <div className="modal__inputs">
                    <label>
                        <input 
                            type="text" 
                            placeholder="Title"
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                        />
                        <span>Title</span>
                    </label>
                    <label>
                        <input 
                            type="text" 
                            placeholder="Text" 
                            value={text}
                            onChange={(event) => setText(event.target.value)}
                        />
                        <span>Text</span>
                    </label>
                </div>
            <div className="modal__btns">
                <button onClick={() => close()} className="modal__btn red">Отмена</button>
                {!isEdit && <button onClick={() => addOrChange()} className="modal__btn purple">Добавить</button>}
                {isEdit &&  <button onClick={() => addOrChange()}  className="modal__btn purple">Изменить</button>}
            </div>
            </div>
        </div>
    </>
  )
}

export default Modal