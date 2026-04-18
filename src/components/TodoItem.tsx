'use client'

import { useTransition } from 'react'
import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { toggleTodo, deleteTodo } from '@/app/actions/todos'
import { cn } from '@/lib/utils'
import type { Todo } from '@/lib/supabase'

export function TodoItem({ todo }: { todo: Todo }) {
  const [isPending, startTransition] = useTransition()

  return (
    <li
      className={cn(
        'flex items-center gap-3 rounded-lg border border-slate-100 bg-white px-4 py-3 shadow-sm transition-opacity',
        isPending && 'opacity-50'
      )}
    >
      <button
        onClick={() => startTransition(() => toggleTodo(todo.id, todo.completed))}
        className={cn(
          'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
          todo.completed
            ? 'border-emerald-500 bg-emerald-500'
            : 'border-slate-300 hover:border-slate-400'
        )}
        aria-label={todo.completed ? '未完了に戻す' : '完了にする'}
      >
        {todo.completed && (
          <svg
            className="h-3 w-3 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      <span
        className={cn(
          'flex-1 text-sm text-slate-700',
          todo.completed && 'line-through text-slate-400'
        )}
      >
        {todo.title}
      </span>

      <Button
        variant="ghost"
        size="icon"
        onClick={() => startTransition(() => deleteTodo(todo.id))}
        className="h-8 w-8 text-slate-400 hover:text-red-500"
        aria-label="削除"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </li>
  )
}
