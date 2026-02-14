import React, { useState } from 'react'

const API = 'http://localhost:3000/api'

export default function CampaignForm() {
  const [name, setName] = useState('')
  const [budget, setBudget] = useState(0)
  const [targetUrl, setTargetUrl] = useState('')
  const [result, setResult] = useState(null)
  const [msg, setMsg] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    const res = await fetch(API + '/campaigns', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ name, budget: Number(budget), targetUrl }),
    })
    const data = await res.json()
    setResult(data)
  }

  const logConversion = async () => {
    if (!result || !result.campaign || !result.campaign._id) return
    const revenueRaw = window.prompt('Conversion revenue (number)', '0')
    if (revenueRaw == null) return
    const revenue = Number(revenueRaw) || 0
    try {
      const res = await fetch(API + `/campaigns/${result.campaign._id}/conversions`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ revenue }),
      })
      const body = await res.json()
      if (res.ok) setMsg('Conversion logged')
      else setMsg(body.message || 'Error logging conversion')
    } catch (err) {
      setMsg(err.message)
    }
    setTimeout(() => setMsg(''), 3000)
  }

  return (
    <section>
      <h2>Create Campaign</h2>
      <form onSubmit={submit}>
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
        <label>
          Budget
          <input type="number" value={budget} onChange={(e) => setBudget(e.target.value)} required />
        </label>
        <label>
          Target URL
          <input value={targetUrl} onChange={(e) => setTargetUrl(e.target.value)} required />
        </label>
        <button type="submit">Create</button>
      </form>

      {result && (
        <div className="result">
          <h3>{result.message}</h3>
          <pre>{JSON.stringify(result.campaign, null, 2)}</pre>
          <p>
            Tracking link: <a href={result.trackingLink}>{result.trackingLink}</a>
          </p>
          <div style={{marginTop:8}}>
            <button className="btn" onClick={logConversion}>Log Conversion (test)</button>
            <button className="btn secondary" style={{marginLeft:8}} onClick={()=>navigator.clipboard && navigator.clipboard.writeText(result.trackingLink)}>Copy Link</button>
          </div>
          {msg && <div className="small" style={{marginTop:8}}>{msg}</div>}
        </div>
      )}
    </section>
  )
}
