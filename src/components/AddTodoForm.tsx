'use client'

import { useRef, useTransition } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { addTodo } from '@/app/actions/todos'

export function AddTodoForm() {
  const [isPending, startTransition] = useTransition()
  const formRef = useRef<HTMLFormElement>(null)

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      await addTodo(formData)
      formRef.current?.reset()
    })
  }

  return (
    <form ref={formRef} action={handleSubmit} className="flex gap-2">
      <Input
        name="title"
        placeholder="新しいタスクを入力..."
        required
        disabled={isPending}
        className="flex-1"
      />
      <Button type="submit" disabled={isPending}>
        <Plus className="h-4 w-4" />
        追加
      </Button>
    </form>
  )
}
