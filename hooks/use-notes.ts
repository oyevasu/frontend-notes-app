'use client'

import { useState, useEffect } from 'react'

export interface Note {
  id: string
  title: string
  description: string
  category: 'All Notes' | 'Work' | 'Personal' | 'Ideas'
  createdAt: string
}

export interface UseNotesReturn {
  notes: Note[]
  filteredNotes: Note[]
  selectedCategory: string
  setSelectedCategory: (category: string) => void
  addNote: (note: Omit<Note, 'id' | 'createdAt'>) => void
  updateNote: (id: string, updates: Partial<Note>) => void
  deleteNote: (id: string) => void
  isLoading: boolean
}

const STORAGE_KEY = 'notes_app_data'
const CATEGORIES = ['All Notes', 'Work', 'Personal', 'Ideas']

export function useNotes(): UseNotesReturn {
  const [notes, setNotes] = useState<Note[]>([])
  const [selectedCategory, setSelectedCategory] = useState('All Notes')
  const [isLoading, setIsLoading] = useState(true)

  // Load notes from localStorage on mount
  useEffect(() => {
    const loadNotes = async () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored) {
          setNotes(JSON.parse(stored))
        } else {
          // Load from public/notes.json
          const response = await fetch('/notes.json')
          const data = await response.json()
          setNotes(data.notes)
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data.notes))
        }
      } catch (error) {
        console.error('Failed to load notes:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadNotes()
  }, [])

  const filteredNotes = selectedCategory === 'All Notes'
    ? notes
    : notes.filter(note => note.category === selectedCategory)

  const addNote = (noteData: Omit<Note, 'id' | 'createdAt'>) => {
    // Handle duplicate titles within a category
    const titleCountInCategory = notes.filter(
      n => n.title.startsWith(noteData.title) && n.category === noteData.category
    ).length

    let finalTitle = noteData.title
    if (titleCountInCategory > 0) {
      finalTitle = `${noteData.title} (${titleCountInCategory + 1})`
    }

    const newNote: Note = {
      ...noteData,
      id: Date.now().toString(),
      title: finalTitle,
      createdAt: new Date().toISOString(),
    }

    const updated = [...notes, newNote]
    setNotes(updated)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  }

  const updateNote = (id: string, updates: Partial<Note>) => {
    const updated = notes.map(note =>
      note.id === id ? { ...note, ...updates } : note
    )
    setNotes(updated)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  }

  const deleteNote = (id: string) => {
    const updated = notes.filter(note => note.id !== id)
    setNotes(updated)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  }

  return {
    notes,
    filteredNotes,
    selectedCategory,
    setSelectedCategory,
    addNote,
    updateNote,
    deleteNote,
    isLoading,
  }
}
