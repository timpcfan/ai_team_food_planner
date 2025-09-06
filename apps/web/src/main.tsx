import { StrictMode, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/tokens.css'

type Tab = 'plan' | 'inventory' | 'list' | 'equipment'

function App() {
  const [tab, setTab] = useState<Tab>('plan')
  return (
    <div className="app">
      <header className="header"><b>食谱规划助手</b></header>
      <main className="content">
        {tab === 'plan' && <PlanPage/>}
        {tab === 'inventory' && <InventoryPage/>}
        {tab === 'list' && <ListPage/>}
        {tab === 'equipment' && <EquipmentPage/>}
      </main>
      <nav className="tabbar">
        <a className={`tab ${tab==='plan'?'active':''}`} onClick={()=>setTab('plan')}>计划</a>
        <a className={`tab ${tab==='inventory'?'active':''}`} onClick={()=>setTab('inventory')}>库存</a>
        <a className={`tab ${tab==='list'?'active':''}`} onClick={()=>setTab('list')}>清单</a>
        <a className={`tab ${tab==='equipment'?'active':''}`} onClick={()=>setTab('equipment')}>器材</a>
      </nav>
    </div>
  )
}

function PlanPage(){
  const [loading,setLoading]=useState(false)
  const [result,setResult]=useState<any>(null)
  async function generate(){
    setLoading(true)
    try{
      const res=await fetch('http://localhost:3000/plan/generate',{method:'POST'})
      setResult(await res.json())
    }catch(err){
      console.error(err)
    }finally{setLoading(false)}
  }
  return (
    <div className="card">
      <h3>周计划</h3>
      <button className="btn" onClick={generate} disabled={loading}>{loading?'生成中…':'生成'}</button>
      <pre style={{whiteSpace:'pre-wrap'}}>{result?JSON.stringify(result,null,2):'（点击生成查看示例）'}</pre>
    </div>
  )
}

function InventoryPage(){
  return <div className="card"><h3>库存</h3><p>稍后接入 /inventory</p></div>
}
function ListPage(){
  return <div className="card"><h3>购物清单</h3><p>稍后接入 /shopping-list/generate</p></div>
}
function EquipmentPage(){
  return <div className="card"><h3>器材</h3><p>稍后接入 /equipment</p></div>
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)

