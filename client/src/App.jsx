import React, { useState } from 'react'
import CampaignForm from './components/CampaignForm'
import Analytics from './components/Analytics'

export default function App() {
  const [view, setView] = useState('analytics')

  return (
    <div className="app">
      <header>
        <h1>Ad Campaign Dashboard</h1>
        <nav>
          <button onClick={() => setView('analytics')}>Analytics</button>
          <button onClick={() => setView('create')}>Create Campaign</button>
        </nav>
      </header>
      <main>
        {view === 'analytics' && <Analytics />}
        {view === 'create' && <CampaignForm />}
      </main>
    </div>
  )
}
