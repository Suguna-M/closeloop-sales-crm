import { AuthProvider } from '@/store/AuthProvider'
import { CrmProvider } from '@/store/CrmProvider'
import { RouterProvider } from '@/store/RouterProvider'

export function AppProviders({ children }) {
  return (
    <RouterProvider>
      <AuthProvider>
        <CrmProvider>{children}</CrmProvider>
      </AuthProvider>
    </RouterProvider>
  )
}
