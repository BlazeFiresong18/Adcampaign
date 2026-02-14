import React, { useEffect, useState } from 'react'
import { Bar } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

const API = 'http://localhost:3000/api'

export default function Analytics() {
  const [data, setData] = useState(null)
  const [campaignId, setCampaignId] = useState('')
  const [msg, setMsg] = useState('')

  useEffect(() => { fetchData() }, [])

  async function fetchData(id) {
    const url = API + '/analytics' + (id ? '?campaignId=' + id : '')
    const res = await fetch(url)
    setData(await res.json())
  }

  const logConversion = async () => {
    if (!campaignId) return alert('Enter a campaign id to log conversion')
    const revenueRaw = window.prompt('Conversion revenue (number)', '0')
    if (revenueRaw == null) return
    const revenue = Number(revenueRaw) || 0
    try {
      const res = await fetch(API + `/campaigns/${campaignId}/conversions`, {
        method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ revenue }),
      })
      const body = await res.json()
      if (res.ok) setMsg('Conversion logged')
      else setMsg(body.message || 'Error')
    } catch (err) {
      setMsg(err.message)
    }
    setTimeout(()=>setMsg(''),3000)
  }

  return (
    <section>
      <h2>Analytics</h2>
      <div className="controls">
        <input placeholder="campaignId (optional)" value={campaignId} onChange={e=>setCampaignId(e.target.value)} />
        <button className="btn" onClick={() => fetchData(campaignId)}>Fetch</button>
        <button className="btn secondary" onClick={logConversion}>Log Conversion (manual)</button>
      </div>

      {data ? (
        <>
          <div className="metrics">
            <div className="metric-card">
              <h3>Total Clicks</h3>
              <p>{data.totalClicks}</p>
            </div>
            <div className="metric-card">
              <h3>Total Conversions</h3>
              <p>{data.totalConversions}</p>
            </div>
            <div className="metric-card">
              <h3>Total Revenue</h3>
              <p>${Number(data.totalRevenue||0).toFixed(2)}</p>
            </div>
            <div className="metric-card">
              <h3>Conversion Rate</h3>
              <p>{Math.round((data.conversionRate||0)*100)}%</p>
            </div>
            <div className="metric-card">
              <h3>Spend</h3>
              <p>${Number(data.spend||0).toFixed(2)}</p>
            </div>
            <div className="metric-card">
              <h3>ROI</h3>
              <p>{data.roi === null ? 'n/a' : (Math.round(data.roi*100)/100)}</p>
            </div>
          </div>

          <div className="chart-wrap">
            <Bar data={{
              labels: ['Clicks','Conversions','Revenue'],
              datasets: [{ label: 'Counts/Value', data: [data.totalClicks, data.totalConversions, data.totalRevenue], backgroundColor: ['#36a2eb','#4caf50','#ff6384'] }]
            }} />
          </div>
        </>
      ) : (
        <div>Loading...</div>
      )}
      {msg && <div className="small" style={{marginTop:10}}>{msg}</div>}
    </section>
  )
}
