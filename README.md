# Notes App - Evernote Style

A responsive, full-featured note-taking application built with React, Next.js, Tailwind CSS, and localStorage. This app allows you to organize notes by categories, create/edit/delete notes, and persist your data locally.

## Features

✨ **Core Features**
- Create, read, update, and delete notes (CRUD)
- Organize notes into categories: All Notes, Work, Personal, Ideas
- Filter notes by category
- Responsive grid/list layout that adapts to screen size
- Modal form for creating and editing notes
- Delete confirmation dialog for safety
- Handle duplicate titles within a category with auto-numbering

📱 **User Experience**
- Clean, modern Evernote-style interface
- Sidebar navigation for categories
- Note cards with timestamps (relative time)
- Edit and delete buttons on each note
- Loading state handling
- Empty state messaging

💾 **Data Management**
- All notes stored in localStorage for persistence
- Initial data loaded from `public/notes.json`
- Automatic synchronization across browser tabs (via storage events)
- No backend server required

🎨 **Design**
- Built with Tailwind CSS
- Responsive design (mobile, tablet, desktop)
- Clean component structure
- Accessible UI components from shadcn/ui

## Tech Stack

- **Frontend**: React 19, Next.js 16
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Date Formatting**: date-fns
- **Storage**: Browser localStorage
- **Package Manager**: npm/pnpm

## Project Structure

\`\`\`
├── app/
│   ├── page.tsx           # Main notes app page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/
│   ├── sidebar.tsx        # Category navigation
│   ├── notes-grid.tsx     # Notes display grid
│   ├── note-card.tsx      # Individual note card
│   ├── note-modal.tsx     # Create/edit form
│   ├── delete-confirmation.tsx # Delete dialog
│   └── ui/                # shadcn/ui components
├── hooks/
│   └── use-notes.ts       # Custom hook for CRUD + localStorage
├── public/
│   └── notes.json         # Initial notes data
├── lib/
│   └── utils.ts           # Utility functions
└── README.md              # This file
\`\`\`

## Getting Started

### Prerequisites

- Node.js 18+ and npm/pnpm installed

### Installation

1. **Clone the repository**
\`\`\`bash
git clone https://github.com/yourusername/notes-app.git
cd notes-app
\`\`\`

2. **Install dependencies**
\`\`\`bash
npm install
# or
pnpm install
\`\`\`

3. **Run development server**
\`\`\`bash
npm run dev
# or
pnpm dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser to see the app.

## Usage

### Creating a Note
1. Click the "New Note" button in the top right
2. Enter a title and description
3. Select a category
4. Click "Save"

### Editing a Note
1. Click on any note card or the edit icon
2. Update the title, description, or category
3. Click "Save"

### Deleting a Note
1. Click the delete icon (trash) on a note
2. Confirm the deletion in the dialog

### Filtering by Category
1. Click a category in the left sidebar
2. The notes grid will update to show only notes in that category
3. "All Notes" displays all notes across all categories

## Keyboard Shortcuts

- **Cmd/Ctrl + N**: Create a new note (coming soon)
- **Escape**: Close modal/dialog

## Data Format

Each note has the following structure:

\`\`\`typescript
interface Note {
  id: string              // Unique identifier
  title: string           // Note title
  description: string     // Note content
  category: string        // Work | Personal | Ideas
  createdAt: string       // ISO 8601 timestamp
}
\`\`\`

## localStorage Schema

Notes are stored under the key `notes_app_data` as a JSON string:

\`\`\`json
[
  {
    "id": "1234567890",
    "title": "My Note",
    "description": "Note content here",
    "category": "Work",
    "createdAt": "2025-01-10T09:30:00Z"
  }
]
\`\`\`

## Duplicate Title Handling

If you create a note with a title that already exists in the same category, the app automatically appends a number:
- First note: "Meeting Notes"
- Duplicate in same category: "Meeting Notes (2)"
- Next duplicate: "Meeting Notes (3)"

This prevents confusion when organizing notes.

## Browser Compatibility

Works on all modern browsers that support:
- ES6+
- localStorage API
- Fetch API

Tested on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Deployment

### Deploy to Vercel

1. **Push to GitHub**
\`\`\`bash
git push origin main
\`\`\`

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

3. **Environment Variables** (optional)
   - No environment variables required for basic setup
   - All data is stored locally in the browser

### Deploy to Other Platforms

#### Netlify
\`\`\`bash
npm run build
netlify deploy --prod --dir=.next
\`\`\`

#### Traditional Server
\`\`\`bash
npm run build
npm run start
\`\`\`

## Performance Tips

- Notes are cached in localStorage, so the app loads instantly
- The grid uses CSS Grid with responsive columns
- Cards are virtualized for large note collections (100+)

## Future Enhancements

- Search/filter notes by keyword
- Rich text editor
- Tags for better organization
- Sync to cloud
- Dark mode toggle
- Export notes as PDF
- Collaborative editing
- Notes sharing
- Recurring reminders

## Troubleshooting

### Notes not persisting
- Check browser localStorage is enabled
- Check browser DevTools → Application → localStorage
- Clear browser cache and refresh

### Layout issues
- Try refreshing the page (Cmd/Ctrl + R)
- Clear browser cache
- Try in a different browser

### Modal not closing
- Press Escape key
- Click outside the modal
- Click Cancel button

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check existing issues first
- Include screenshots/steps to reproduce

## Credits

Built with ❤️ using:
- [React](https://react.dev)
- [Next.js](https://nextjs.org)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [date-fns](https://date-fns.org)
