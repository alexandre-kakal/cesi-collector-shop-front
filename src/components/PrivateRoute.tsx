import { Navigate, Outlet } from 'react-router-dom'
import { useSession } from '@/hooks/use-auth'
import { Role } from '@/lib/types'

type PrivateRouteProps = {
  roles?: Role[]
}

export function PrivateRoute({ roles }: PrivateRouteProps) {
  const { data: user, isLoading } = useSession()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-muted-foreground">Chargement...</p>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}
