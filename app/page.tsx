'use client'

import { useState, useEffect } from 'react'

type Record = {
  id: string
  title: string
  type: string
  memo: string
  created_at: string
}

export default function Home() {
  const [records, setRecords] = useState<Record[]>([])
  const [title, setTitle] = useState('')
  const [type, setType] = useState('映画')
  const [memo, setMemo] = useState('')
  const [suggestion, setSuggestion] = useState('')
  const [loading, setLoading] = useState(false)
  const [suggesting, setSuggesting] = useState(false)

  useEffect(() => {
    fetchRecords()
  }, [])

  const fetchRecords = async () => {
    const res = await fetch('/api/records')
    const data = await res.json()
    setRecords(data.records || [])
  }

  const addRecord = async () => {
    if (!title) return
    setLoading(true)
    await fetch('/api/records', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, type, memo })
    })
    setTitle('')
    setMemo('')
    await fetchRecords()
    setLoading(false)
  }

  const getSuggestion = async () => {
    if (records.length === 0) return
    setSuggesting(true)
    const res = await fetch('/api/suggest', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ records })
    })
    const data = await res.json()
    setSuggestion(data.suggestion)
    setSuggesting(false)
  }

  return (
    <main className="min-h-screen bg-black text-white p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">moves</h1>
      <p className="text-gray-400 text-sm mb-8">見た・読んだを記録して、次にハマるものをAIが予測する</p>

      {/* 入力フォーム */}
      <div className="bg-gray-900 rounded-xl p-4 mb-6 space-y-3">
        <select
          value={type}
          onChange={e => setType(e.target.value)}
          className="w-full bg-gray-800 rounded-lg px-3 py-2 text-sm"
        >
          <option>映画</option>
          <option>本</option>
          <option>アニメ</option>
          <option>漫画</option>
          <option>ドラマ</option>
        </select>
        <input
          type="text"
          placeholder="タイトルを入力"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="w-full bg-gray-800 rounded-lg px-3 py-2 text-sm"
        />
        <input
          type="text"
          placeholder="一言メモ（任意）"
          value={memo}
          onChange={e => setMemo(e.target.value)}
          className="w-full bg-gray-800 rounded-lg px-3 py-2 text-sm"
        />
        <button
          onClick={addRecord}
          disabled={loading}
          className="w-full bg-white text-black font-bold rounded-lg py-2 text-sm disabled:opacity-50"
        >
          {loading ? '追加中...' : '追加する'}
        </button>
      </div>

      {/* AI提案ボタン */}
      {records.length > 0 && (
        <button
          onClick={getSuggestion}
          disabled={suggesting}
          className="w-full bg-purple-600 hover:bg-purple-700 font-bold rounded-xl py-3 text-sm mb-6 disabled:opacity-50"
        >
          {suggesting ? 'AIが分析中...' : '✨ 次にハマるものをAIに聞く'}
        </button>
      )}

      {/* AI提案結果 */}
      {suggestion && (
        <div className="bg-purple-900/30 border border-purple-500/30 rounded-xl p-4 mb-6">
          <p className="text-purple-300 text-xs font-bold mb-2">AIからの提案</p>
          <p className="text-sm whitespace-pre-wrap">{suggestion}</p>
        </div>
      )}

      {/* 記録リスト */}
      <div className="space-y-2">
        {records.map(record => (
          <div key={record.id} className="bg-gray-900 rounded-xl p-3 flex justify-between items-start">
            <div>
              <span className="text-xs text-gray-500 mr-2">{record.type}</span>
              <span className="text-sm font-medium">{record.title}</span>
              {record.memo && <p className="text-xs text-gray-400 mt-1">{record.memo}</p>}
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
