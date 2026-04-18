'use server'

import { revalidatePath } from 'next/cache'
import { supabase } from '@/lib/supabase'

export async function addTodo(formData: FormData) {
  const title = formData.get('title') as string
  if (!title?.trim()) return

  await supabase.from('todos').insert({ title: title.trim(), completed: false })
  revalidatePath('/')
}

export async function toggleTodo(id: string, completed: boolean) {
  await supabase.from('todos').update({ completed: !completed }).eq('id', id)
  revalidatePath('/')
}

export async function deleteTodo(id: string) {
  await supabase.from('todos').delete().eq('id', id)
  revalidatePath('/')
}
