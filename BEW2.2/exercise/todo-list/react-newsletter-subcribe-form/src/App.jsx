import { useState } from 'react'

function App() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subscribedEmail, setSubscribedEmail] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setSubscribedEmail(email)
  }

  function handleSubscribeAnother() {
    setName('')
    setEmail('')
    setSubscribedEmail('')
  }

  return (
    <main style={{ maxWidth: '480px', margin: '0 auto', padding: '32px 20px' }}>
      {subscribedEmail ? (
        <section aria-live="polite">
          <p style={{ color: 'green' }}>
            Please check your email ({subscribedEmail}) for confirmation
          </p>
          <button type="button" onClick={handleSubscribeAnother}>
            Subscribe to another email
          </button>
        </section>
      ) : (
        <form
          onSubmit={handleSubmit}
          style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
        >
          <h1>Subscribe to our newsletter</h1>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <button type="submit">Subscribe</button>
        </form>
      )}
    </main>
  )
}

export default App
