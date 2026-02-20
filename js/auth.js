// js/auth.js
import { supabase } from './supabase.js'

const emailEl = document.getElementById('email')
const passEl = document.getElementById('password')
const signInBtn = document.getElementById('signin')
const signUpBtn = document.getElementById('signup')
const msgEl = document.getElementById('message')

function showMessage(text, isError = false) {
  msgEl.textContent = text
  msgEl.style.color = isError ? 'var(--error)' : 'var(--accent)'
}

signInBtn.addEventListener('click', async () => {
  const email = emailEl.value.trim()
  const password = passEl.value
  if (!email || !password) return showMessage('Enter email and password', true)

  showMessage('Signing in...')
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) return showMessage(error.message || 'Sign in failed', true)

  showMessage('Signed in — redirecting...')
  setTimeout(() => (location.href = 'dashboard.html'), 700)
})

signUpBtn.addEventListener('click', async () => {
  const email = emailEl.value.trim()
  const password = passEl.value
  if (!email || !password) return showMessage('Enter email and password', true)

  showMessage('Creating account...')
  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error) return showMessage(error.message || 'Sign up failed', true)

  showMessage('Account created. Check your email to confirm.')
})

// Optional: redirect if already signed in
(async function checkSession() {
  const { data } = await supabase.auth.getSession()
  if (data?.session) {
    // already signed in
    location.href = 'dashboard.html'
  }
})()
