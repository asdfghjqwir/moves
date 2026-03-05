import { supabase } from '@/lib/supabase'
import { NextResponse } from 'next/server'

export async function GET() {
  const { data, error } = await supabase
    .from('records')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ error }, { status: 500 })
  return NextResponse.json({ records: data })
}

export async function POST(request: Request) {
  const { title, type, memo } = await request.json()

  const { data, error } = await supabase
    .from('records')
    .insert([{ title, type, memo }])
    .select()

  if (error) return NextResponse.json({ error }, { status: 500 })
  return NextResponse.json({ record: data[0] })
}
