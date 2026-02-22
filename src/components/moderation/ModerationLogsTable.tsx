import { ModerationLog, ModerationAction } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { formatDateTime } from '@/lib/utils'
import { Check, X as XIcon } from 'lucide-react'

type ModerationLogsTableProps = {
  logs: ModerationLog[]
}

export function ModerationLogsTable({ logs }: ModerationLogsTableProps) {
  if (logs.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        Aucun historique de modération
      </div>
    )
  }

  const getActionBadge = (action: ModerationAction) => {
    if (action === ModerationAction.APPROVE) {
      return (
        <Badge variant="success" className="gap-1">
          <Check className="h-3 w-3" />
          Approuvée
        </Badge>
      )
    }
    return (
      <Badge variant="destructive" className="gap-1">
        <XIcon className="h-3 w-3" />
        Rejetée
      </Badge>
    )
  }

  return (
    <div className="border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-4 font-semibold">Date</th>
              <th className="text-left p-4 font-semibold">Admin</th>
              <th className="text-left p-4 font-semibold">Annonce</th>
              <th className="text-left p-4 font-semibold">Action</th>
              <th className="text-left p-4 font-semibold">Motif</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id} className="border-t hover:bg-muted/30">
                <td className="p-4 text-sm text-muted-foreground">
                  {formatDateTime(log.createdAt)}
                </td>
                <td className="p-4">
                  <div className="text-sm">
                    <p className="font-medium">{log.admin?.name || 'Admin'}</p>
                    <p className="text-muted-foreground">{log.admin?.email}</p>
                  </div>
                </td>
                <td className="p-4">
                  <div>
                    <p className="font-medium">{log.listing?.title || 'Annonce supprimée'}</p>
                    <p className="text-sm text-muted-foreground">
                      {log.listing?.seller?.name || 'Vendeur inconnu'}
                    </p>
                  </div>
                </td>
                <td className="p-4">{getActionBadge(log.action)}</td>
                <td className="p-4">
                  {log.reason ? (
                    <p className="text-sm text-muted-foreground max-w-md">{log.reason}</p>
                  ) : (
                    <span className="text-sm text-muted-foreground italic">-</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
