import { CheckSquare } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AddTodoForm } from '@/components/AddTodoForm'
import { TodoItem } from '@/components/TodoItem'
import { supabase } from '@/lib/supabase'

export default async function Home() {
  const { data: todos } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: false })

  const allTodos = todos ?? []
  const completedCount = allTodos.filter((t) => t.completed).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 sm:p-8">
      <div className="mx-auto max-w-lg">
        <div className="mb-8 text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <CheckSquare className="h-8 w-8 text-emerald-500" />
            <h1 className="text-3xl font-bold text-slate-800">TODO</h1>
          </div>
          <p className="text-sm text-slate-500">
            {allTodos.length === 0
              ? 'タスクがありません'
              : `${completedCount} / ${allTodos.length} 完了`}
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base text-slate-700">タスクを追加</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <AddTodoForm />

            {allTodos.length > 0 && (
              <div className="pt-2">
                <p className="mb-3 text-xs font-medium uppercase tracking-wider text-slate-400">
                  タスク一覧
                </p>
                <ul className="space-y-2">
                  {allTodos.map((todo) => (
                    <TodoItem key={todo.id} todo={todo} />
                  ))}
                </ul>
              </div>
            )}

            {allTodos.length === 0 && (
              <div className="py-8 text-center text-slate-400">
                <CheckSquare className="mx-auto mb-2 h-10 w-10 opacity-30" />
                <p className="text-sm">タスクを追加してください</p>
              </div>
            )}
          </CardContent>
        </Card>

        {completedCount > 0 && (
          <p className="mt-4 text-center text-xs text-slate-400">
            完了済み: {completedCount}件
          </p>
        )}
      </div>
    </div>
  )
}
