import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { Package, Plus } from 'lucide-react'

const sellerSidebarItems = [
  {
    label: 'Mes annonces',
    href: '/seller/listings',
    icon: <Package className="h-4 w-4" />,
  },
  {
    label: 'Créer une annonce',
    href: '/seller/listings/new',
    icon: <Plus className="h-4 w-4" />,
  },
]

export function SellerLayout() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar items={sellerSidebarItems} />
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
