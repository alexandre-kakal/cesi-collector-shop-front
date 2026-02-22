import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { Shield, FileText, FolderTree } from 'lucide-react'

const adminSidebarItems = [
  {
    label: 'File de modération',
    href: '/admin/moderation',
    icon: <Shield className="h-4 w-4" />,
  },
  {
    label: 'Historique',
    href: '/admin/moderation/logs',
    icon: <FileText className="h-4 w-4" />,
  },
  {
    label: 'Catégories',
    href: '/admin/categories',
    icon: <FolderTree className="h-4 w-4" />,
  },
]

export function AdminLayout() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar items={adminSidebarItems} />
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
