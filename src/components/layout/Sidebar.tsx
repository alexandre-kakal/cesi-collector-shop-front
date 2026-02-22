import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'

type SidebarItem = {
  label: string
  href: string
  icon?: React.ReactNode
}

type SidebarProps = {
  items: SidebarItem[]
}

export function Sidebar({ items }: SidebarProps) {
  const location = useLocation()

  return (
    <aside className="w-64 border-r bg-muted/10 min-h-screen p-4">
      <nav className="space-y-2">
        {items.map((item) => {
          const isActive = location.pathname === item.href
          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-2 rounded-md transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-muted'
              )}
            >
              {item.icon}
              {item.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
