import { AppLayout } from "@/components/layout/AppLayout";
import { useGetDashboardStats } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Film, CheckCircle2, Clock, XCircle, Plus } from "lucide-react";
import { format } from "date-fns";

export default function Dashboard() {
  const { data: stats, isLoading, isError } = useGetDashboardStats();

  if (isError) {
    return (
      <AppLayout>
        <div className="p-8 flex items-center justify-center h-full">
          <div className="text-center space-y-4">
            <XCircle className="w-12 h-12 text-destructive mx-auto" />
            <h2 className="text-xl font-semibold">Failed to load dashboard</h2>
            <p className="text-muted-foreground">Please check your connection and try again.</p>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="p-8 max-w-7xl mx-auto w-full space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground mt-1">Overview of your video projects and rendering jobs.</p>
          </div>
          <Link href="/generator">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Project
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard 
            title="Total Projects" 
            value={stats?.totalProjects} 
            icon={<Film className="w-4 h-4 text-primary" />} 
            isLoading={isLoading} 
          />
          <StatCard 
            title="Completed Renders" 
            value={stats?.completedRenders} 
            icon={<CheckCircle2 className="w-4 h-4 text-[#35F2A1]" />} 
            isLoading={isLoading} 
          />
          <StatCard 
            title="Active Jobs" 
            value={stats?.activeJobs} 
            icon={<Clock className="w-4 h-4 text-orange-400" />} 
            isLoading={isLoading} 
          />
          <StatCard 
            title="Failed Jobs" 
            value={stats?.failedJobs} 
            icon={<XCircle className="w-4 h-4 text-destructive" />} 
            isLoading={isLoading} 
          />
        </div>

        {/* Recent Projects */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Recent Projects</h2>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map(i => <Skeleton key={i} className="h-40 w-full rounded-xl bg-card" />)}
            </div>
          ) : stats?.recentProjects?.length === 0 ? (
            <Card className="bg-card/50 border-dashed">
              <CardContent className="flex flex-col items-center justify-center h-48 text-center">
                <Film className="w-10 h-10 text-muted-foreground mb-4 opacity-50" />
                <p className="text-muted-foreground mb-4">No projects created yet.</p>
                <Link href="/generator">
                  <Button variant="outline">Create your first project</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {stats?.recentProjects.map((project) => (
                <Link key={project.id} href={`/editor/${project.id}`}>
                  <Card className="hover:border-primary/50 transition-colors cursor-pointer group h-full flex flex-col">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-base truncate pr-2" title={project.title}>
                          {project.title}
                        </CardTitle>
                        <ProjectStatusBadge status={project.status} />
                      </div>
                    </CardHeader>
                    <CardContent className="mt-auto pt-4 flex items-center justify-between text-xs text-muted-foreground">
                      <span className="font-mono">ID: {project.id.slice(0, 8)}</span>
                      <span>{format(new Date(project.updatedAt), "MMM d, yyyy")}</span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}

function StatCard({ title, value, icon, isLoading }: { title: string, value?: number, icon: React.ReactNode, isLoading: boolean }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-8 w-16" />
        ) : (
          <div className="text-2xl font-bold">{value || 0}</div>
        )}
      </CardContent>
    </Card>
  );
}

export function ProjectStatusBadge({ status }: { status: string }) {
  switch (status) {
    case "completed":
      return <Badge variant="outline" className="text-[#35F2A1] border-[#35F2A1]/30 bg-[#35F2A1]/10">Completed</Badge>;
    case "rendering":
      return <Badge variant="outline" className="text-orange-400 border-orange-400/30 bg-orange-400/10 animate-pulse">Rendering</Badge>;
    case "failed":
      return <Badge variant="outline" className="text-destructive border-destructive/30 bg-destructive/10">Failed</Badge>;
    default:
      return <Badge variant="outline" className="text-muted-foreground border-muted-foreground/30">Draft</Badge>;
  }
}