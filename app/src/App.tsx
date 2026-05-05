import { ToastProvider } from './hooks/useToast'
import { TodoPage } from './pages/TodoPage'

export const App = () => (
  <ToastProvider>
    <TodoPage />
  </ToastProvider>
)
