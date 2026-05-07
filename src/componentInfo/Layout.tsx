import React from 'react'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
        <header>
            <h1>My App</h1>
        </header>
        <main>
            {children}
        </main>
        <footer>
            <p>&copy; 2024 My App</p>
        </footer>
    </div>
  )
}
