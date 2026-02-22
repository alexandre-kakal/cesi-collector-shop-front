import { useState, useMemo } from 'react'
import { useModerationLogs } from '@/hooks/use-moderation'
import { ModerationAction } from '@/lib/types'
import { ModerationLogsTable } from '@/components/moderation/ModerationLogsTable'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { FileText } from 'lucide-react'

export function ModerationLogsPage() {
  const { data: logs = [], isLoading } = useModerationLogs()
  const [activeTab, setActiveTab] = useState<'all' | ModerationAction>('all')

  const enrichedLogs = useMemo(
    () =>
      [...logs].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ),
    [logs]
  )

  const filteredLogs = useMemo(() => {
    if (activeTab === 'all') {
      return enrichedLogs
    }
    return enrichedLogs.filter((log) => log.action === activeTab)
  }, [enrichedLogs, activeTab])

  const approveCount = useMemo(
    () => enrichedLogs.filter((l) => l.action === ModerationAction.APPROVE).length,
    [enrichedLogs]
  )
  const rejectCount = useMemo(
    () => enrichedLogs.filter((l) => l.action === ModerationAction.REJECT).length,
    [enrichedLogs]
  )

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-muted-foreground">Chargement...</p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <FileText className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Historique de modération</h1>
          <p className="text-muted-foreground">
            Consultez l'historique complet de toutes les actions de modération
          </p>
        </div>
      </div>

      <Tabs className="mb-6">
        <TabsList>
          <TabsTrigger active={activeTab === 'all'} onClick={() => setActiveTab('all')}>
            Toutes ({enrichedLogs.length})
          </TabsTrigger>
          <TabsTrigger
            active={activeTab === ModerationAction.APPROVE}
            onClick={() => setActiveTab(ModerationAction.APPROVE)}
          >
            Approuvées ({approveCount})
          </TabsTrigger>
          <TabsTrigger
            active={activeTab === ModerationAction.REJECT}
            onClick={() => setActiveTab(ModerationAction.REJECT)}
          >
            Rejetées ({rejectCount})
          </TabsTrigger>
        </TabsList>

        <TabsContent>
          <ModerationLogsTable logs={filteredLogs} />
        </TabsContent>
      </Tabs>

      {enrichedLogs.length > 0 && (
        <div className="mt-6 p-4 bg-muted rounded-lg text-sm text-muted-foreground">
          <p>
            💡 <strong>Astuce :</strong> Les logs de modération sont conservés indéfiniment pour
            assurer la traçabilité des décisions.
          </p>
        </div>
      )}
    </div>
  )
}
