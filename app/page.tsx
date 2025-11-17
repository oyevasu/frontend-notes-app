'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { Sidebar } from '@/components/sidebar'
import { NotesGrid } from '@/components/notes-grid'
import { NoteModal } from '@/components/note-modal'
import { DeleteConfirmation } from '@/components/delete-confirmation'
import { useNotes, Note } from '@/hooks/use-notes'

export default function Home() {
  const {
    filteredNotes,
    selectedCategory,
    setSelectedCategory,
    addNote,
    updateNote,
    deleteNote,
    isLoading,
  } = useNotes()

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingNote, setEditingNote] = useState<Note | undefined>()
  const [deleteConfirmation, setDeleteConfirmation] = useState<{
    isOpen: boolean
    noteId?: string
    noteTitle?: string
  }>({ isOpen: false })

  const handleOpenModal = (note?: Note) => {
    setEditingNote(note)
    setIsModalOpen(true)
  }

  const handleSaveNote = (noteData: Omit<Note, 'id' | 'createdAt'>) => {
    if (editingNote) {
      updateNote(editingNote.id, noteData)
    } else {
      addNote(noteData)
    }
  }

  const handleDeleteClick = (noteId: string, noteTitle: string) => {
    setDeleteConfirmation({
      isOpen: true,
      noteId,
      noteTitle,
    })
  }

  const handleConfirmDelete = () => {
    if (deleteConfirmation.noteId) {
      deleteNote(deleteConfirmation.noteId)
      setDeleteConfirmation({ isOpen: false })
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-foreground/60">Loading notes...</p>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="border-b border-border bg-background px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">{selectedCategory}</h1>
            <p className="text-sm text-foreground/60 mt-1">
              {filteredNotes.length} {filteredNotes.length === 1 ? 'note' : 'notes'}
            </p>
          </div>
          <Button onClick={() => handleOpenModal()} className="gap-2">
            <Plus className="h-4 w-4" />
            New Note
          </Button>
        </header>
        <div className="flex-1 overflow-auto p-6">
          <NotesGrid
            notes={filteredNotes}
            onEdit={handleOpenModal}
            onDelete={(id) => {
              const note = filteredNotes.find(n => n.id === id)
              if (note) handleDeleteClick(id, note.title)
            }}
          />
        </div>
      </main>

      <NoteModal
        isOpen={isModalOpen}
        note={editingNote}
        onClose={() => {
          setIsModalOpen(false)
          setEditingNote(undefined)
        }}
        onSave={handleSaveNote}
      />

      <DeleteConfirmation
        isOpen={deleteConfirmation.isOpen}
        title={deleteConfirmation.noteTitle || ''}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteConfirmation({ isOpen: false })}
      />
    </div>
  )
}
