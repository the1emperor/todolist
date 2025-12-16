import { useEffect, useState } from "react"
import Navbar from "./components/Navbar"
import Notes from "./components/Notes"
import addIcon from './assets/images/edit.svg'
import Modal from "./components/Modal"
import { ToastContainer } from "react-toastify"
import 'react-toastify/dist/ReactToastify.css';



function App() {
  

    const setLS = () => localStorage.notes = JSON.stringify(notes)
    const getLS = () => localStorage.notes ? JSON.parse(localStorage.notes) : []
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [notes, setNotes] = useState(getLS)
    const [isEdit, setIsEdit] = useState(false)
    const [currentNote, setCurrentNote] = useState(null)
    const [search, setSearch] = useState('')
    
    
    const filteredNotes = notes.filter((note) => note.title.toLowerCase().includes(search.toLowerCase()))
    
    
    const addOrChangeHandler = (note) => {
      if(currentNote?.id) {
        const updatedNotes = notes.map((el) => {
          if(el.id == note.id) {
            return note
          }
          return el
        })
        setNotes(updatedNotes)
      }else {
        setNotes([...notes, note])
      }
    }
    
    const deleteNoteHandler = (id) => {
      setNotes(notes.filter((note) => note.id != id))
    }
    
    const changeNoteHandler = (note) => {
      setCurrentNote(note)
      setIsModalOpen(true)
      setIsEdit(true)
    }
    
    const openModalHandler = () => {
      setIsModalOpen(true)
    }
    
    const closeModalHandler = () => {
      setIsEdit(false)
      setIsModalOpen(false)
      setCurrentNote(null)
    }
    
    useEffect(() => {
      setLS()
    }, [notes])
    

  return (
    <>
      <Navbar search={search} setSearch={setSearch}/>
      <Notes notes={filteredNotes} editNote={changeNoteHandler} deleteNote={deleteNoteHandler}/>
      {isModalOpen &&  
        <Modal 
          isEdit={isEdit} 
          addOrChangeHandler={addOrChangeHandler} 
          close={closeModalHandler}
          currentNote={currentNote}
        />
      }
      <button onClick={() => openModalHandler()} className="addNote">
        <img src={addIcon} alt="" />
      </button>
      <ToastContainer/>
    </>
  )
}

export default App
