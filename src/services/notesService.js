import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from '@/firebase'

// The only Firestore collection used by this application.
const COLLECTION = 'notes'

function toNote(snapshot) {
  // "estimate" gives a date immediately, before the server confirms the write.
  const data = snapshot.data({ serverTimestamps: 'estimate' })
  return {
    id: snapshot.id,
    title: data.title,
    content: data.content,
    userId: data.userId,
    createdAt: data.createdAt?.toDate() ?? null,
  }
}

// READ: live list of the signed-in user's notes, newest first.
// Returns the unsubscribe function.
export function subscribeToNotes(userId, onNotes, onError) {
  const ownNotes = query(collection(db, COLLECTION), where('userId', '==', userId))
  return onSnapshot(
    ownNotes,
    (snapshot) => {
      const notes = snapshot.docs.map(toNote)
      notes.sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0))
      onNotes(notes)
    },
    onError,
  )
}

// CREATE
export function createNote(userId, { title, content }) {
  return addDoc(collection(db, COLLECTION), {
    title: title.trim(),
    content: content.trim(),
    userId,
    createdAt: serverTimestamp(),
  })
}

// UPDATE: only title and content change.
export function updateNote(noteId, { title, content }) {
  return updateDoc(doc(db, COLLECTION, noteId), {
    title: title.trim(),
    content: content.trim(),
  })
}

// DELETE
export function deleteNote(noteId) {
  return deleteDoc(doc(db, COLLECTION, noteId))
}
