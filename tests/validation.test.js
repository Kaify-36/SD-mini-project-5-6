import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  isInstitutionalEmail,
  validateNote,
  validateRegistration,
} from '../src/lib/validation.js'

test('accepts ac.bd and its subdomains', () => {
  for (const email of ['a@ac.bd', 'student@iiuc.ac.bd', 'x@cse.du.ac.bd', ' Student@IIUC.AC.BD ']) {
    assert.equal(isInstitutionalEmail(email), true, email)
  }
})

test('rejects other and look-alike domains', () => {
  for (const email of ['a@gmail.com', 'a@fakeac.bd', 'a@ac.bd.evil.com', 'a@iiuc.edu.bd', 'a b@ac.bd', '@ac.bd', 'a@.ac.bd', '']) {
    assert.equal(isInstitutionalEmail(email), false, email)
  }
})

test('registration requires a strong, matching password', () => {
  const weak = validateRegistration({ email: 'a@iiuc.ac.bd', password: 'short', confirmPassword: 'other' })
  assert.ok(weak.password && weak.confirmPassword)
  const good = validateRegistration({ email: 'a@iiuc.ac.bd', password: 'campus123', confirmPassword: 'campus123' })
  assert.deepEqual(good, {})
})

test('notes cannot be blank or oversized', () => {
  assert.deepEqual(Object.keys(validateNote({ title: '  ', content: '' })), ['title', 'content'])
  assert.ok(validateNote({ title: 'x'.repeat(101), content: 'ok' }).title)
  assert.deepEqual(validateNote({ title: 'ok', content: 'ok' }), {})
})
