'use client'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface SidebarProps {
  selectedCategory: string
  onSelectCategory: (category: string) => void
}

const CATEGORIES = ['All Notes', 'Work', 'Personal', 'Ideas']

export function Sidebar({ selectedCategory, onSelectCategory }: SidebarProps) {
  return (
    <aside className="w-48 border-r border-border bg-background p-4 h-full">
      <h2 className="text-sm font-semibold text-foreground mb-6">Categories</h2>
      <nav className="space-y-2">
        {CATEGORIES.map(category => (
          <Button
            key={category}
            variant={selectedCategory === category ? 'default' : 'ghost'}
            className="w-full justify-start"
            onClick={() => onSelectCategory(category)}
          >
            {category}
          </Button>
        ))}
      </nav>
    </aside>
  )
}
