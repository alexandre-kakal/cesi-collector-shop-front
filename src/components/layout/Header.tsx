import { Link } from 'react-router-dom'
import { ShoppingBag, User, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useSession, useLogout } from '@/hooks/use-auth'
import { Role } from '@/lib/types'

export function Header() {
  const { data: user } = useSession()
  const logoutMutation = useLogout()

  const isAuthenticated = !!user

  const handleLogout = () => {
    logoutMutation.mutate()
  }

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-primary">
          <ShoppingBag className="h-8 w-8" />
          Collector.shop
        </Link>

        <nav className="flex items-center gap-4">
          {!isAuthenticated ? (
            <>
              <Link to="/login">
                <Button variant="outline">Se connecter</Button>
              </Link>
              <Link to="/register">
                <Button>S'inscrire</Button>
              </Link>
            </>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  {user?.name}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <div className="px-2 py-1.5 text-sm">
                  <p className="font-medium">{user?.name}</p>
                  <p className="text-xs text-muted-foreground">{user?.email}</p>
                </div>
                <DropdownMenuSeparator />
                {user?.role === Role.SELLER || user?.role === Role.ADMIN ? (
                  <DropdownMenuItem asChild>
                    <Link to="/seller/listings">Mes annonces</Link>
                  </DropdownMenuItem>
                ) : null}
                {user?.role === Role.ADMIN ? (
                  <DropdownMenuItem asChild>
                    <Link to="/admin/moderation">Administration</Link>
                  </DropdownMenuItem>
                ) : null}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  Se déconnecter
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </nav>
      </div>
    </header>
  )
}
