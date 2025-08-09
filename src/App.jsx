import React, { useEffect, useState } from 'react'
const encode = (s) => encodeURIComponent(s)
const gmapsSearch = (q) => `https://www.google.com/maps/search/?api=1&query=${encode(q)}`
function Card({ children }) { return <div className="rounded-2xl bg-white shadow-md p-5 border border-gray-100">{children}</div> }
function Row({ item }) {
  const title = item.title || '일정'; const place = item.place || ''; const note = item.note || '';
  return (<div className="flex flex-col gap-1 border-b last:border-b-0 py-2">
    <div className="flex items-center justify-between gap-2">
      <div className="font-medium">{title}</div>
      {place && <a className="text-sm px-2 py-1 rounded bg-blue-600 text-white hover:bg-blue-500" target="_blank" rel="noreferrer" href={gmapsSearch(place)}>지도 열기</a>}
    </div>
    <div className="text-sm text-gray-700">{place}</div>
    {note && <div className="text-xs text-gray-500">{note}</div>}
  </div>)
}
export default function App() {
  const [data, setData] = useState(null)
  useEffect(() => { fetch('/itinerary.json').then(r=>r.json()).then(setData) }, [])
  if (!data) return <div className="p-6">불러오는 중...</div>
  return (<div className="min-h-screen bg-gray-50">
    <header className="bg-emerald-700 text-white py-6 text-center">
      <h1 className="text-2xl font-bold">나트랑 여행 정보</h1>
      <p className="text-sm opacity-90 mt-1">엑셀 일정 + PDF 꿀팁 기반 자동 생성</p>
    </header>
    <main className="max-w-4xl mx-auto p-4 space-y-4">
      <Card><div className="text-sm text-gray-600">원본: {data.generated_from}</div><div className="text-xs text-gray-400">주요 시트: {data.main_sheet} / 전체 시트: {data.sheets.join(', ')}</div></Card>
      {data.days.map((d) => (<Card key={d.day}>
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div><div className="text-sm text-gray-500">Day {d.day}</div><div className="text-lg font-semibold">{d.label}</div></div>
        </div>
        <div className="mt-3">{d.items.map((it, idx) => <Row key={idx} item={it} />)}</div>
      </Card>))}
      <Card>
        <h2 className="text-xl font-semibold mb-3">현지 꿀팁</h2>
        <ul className="list-disc pl-5 space-y-2">{data.tips.map((t,i)=>(<li key={i}><b>{t.title}</b> — {t.tip}</li>))}</ul>
        <p className="text-xs text-gray-500 mt-2">* 일부는 업로드된 PDF 브리핑 내용을 바탕으로 요약.</p>
      </Card>
      <footer className="text-center text-xs text-gray-400 py-6">© Nha Trang Planner</footer>
    </main>
  </div>)
}