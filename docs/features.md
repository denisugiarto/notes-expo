## Core MVP Features

#### 1. Create Notes

- Title field (optional or required)
- Content field (rich text not needed for MVP — plain text is fine)
- Auto-save on change or explicit “Save” button

#### 2. View Notes List

- Scrollable list of saved notes
- Display title + snippet/preview of content
- Tap to open/edit a note

#### 3. Edit & Delete Notes

- In-place editing
- Delete with confirmation dialog

#### 4. Offline-First Data Storage

- Use SQLite (via expo-sqlite) or AsyncStorage (for simpler use cases)
- All CRUD operations work without internet
- Data persists across app restarts

#### 5. Basic UI/UX

- Clean, minimal interface
- Add note button (e.g., FAB)
- Navigation: List → Note Detail
