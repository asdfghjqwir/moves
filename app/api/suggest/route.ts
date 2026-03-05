import { GoogleGenerativeAI } from '@google/generative-ai'
import { NextResponse } from 'next/server'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)

export async function POST(request: Request) {
  const { records } = await request.json()

  const recordList = records
    .map((r: { title: string; type: string; memo: string }) =>
      `・${r.type}「${r.title}」${r.memo ? `（${r.memo}）` : ''}`
    )
    .join('\n')

  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

  const result = await model.generateContent(`
以下は私が最近見た映画・本・アニメの記録です。

${recordList}

この記録から私の趣味のパターンを分析して、次にハマりそうな作品を3つ提案してください。
各提案に理由も添えてください。日本語で答えてください。
  `)

  const suggestion = result.response.text()

  return NextResponse.json({ suggestion })
}




