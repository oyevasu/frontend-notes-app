'use client'

import { NoteCard } from './note-card'
import { Note } from '@/hooks/use-notes'

interface NotesGridProps {
  notes: Note[]
  onEdit: (note: Note) => void
  onDelete: (id: string) => void
}

export function NotesGrid({ notes, onEdit, onDelete }: NotesGridProps) {
  if (notes.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-center">
        <div>
          <p className="text-lg font-medium text-foreground/60">No notes yet</p>
          <p className="text-sm text-foreground/40">Create a new note to get started</p>
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-max">
      {notes.map(note => (
        <NoteCard
          key={note.id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
