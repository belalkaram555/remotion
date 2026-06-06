import { AppLayout } from "@/components/layout/AppLayout";
import { useListJobs } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { Download, RefreshCw, XCircle } from "lucide-react";
import { Link } from "wouter";

export default function Jobs() {
  const { data: jobs, isLoading, isError, refetch, isRefetching } = useListJobs({
    query: { refetchInterval: 5000 } // Auto-refresh every 5s
  });

  return (
    <AppLayout>
      <div className="p-8 max-w-6xl mx-auto w-full space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Render Jobs</h1>
            <p className="text-muted-foreground mt-1">Monitor your video rendering queue and history.</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => refetch()} disabled={isRefetching}>
            <RefreshCw className={`w-4 h-4 mr-2 ${isRefetching ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead>Job ID</TableHead>
                  <TableHead>Project</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>Started</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i} className="border-border">
                      <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                      <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-24 rounded-full" /></TableCell>
                      <TableCell><Skeleton className="h-2 w-full" /></TableCell>
                      <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                      <TableCell><Skeleton className="h-8 w-8 ml-auto" /></TableCell>
                    </TableRow>
                  ))
                ) : isError ? (
                  <TableRow>
                    <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                      <div className="flex flex-col items-center justify-center">
                        <XCircle className="w-8 h-8 text-destructive mb-2" />
                        Failed to load jobs
                      </div>
                    </TableCell>
                  </TableRow>
                ) : !jobs || jobs.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                      No render jobs found.
                    </TableCell>
                  </TableRow>
                ) : (
                  jobs.map((job) => (
                    <TableRow key={job.id} className="border-border hover:bg-muted/30 transition-colors">
                      <TableCell className="font-mono text-xs text-muted-foreground">
                        {job.id.slice(0, 8)}
                      </TableCell>
                      <TableCell>
                        <Link href={`/editor/${job.projectId}`} className="hover:text-primary transition-colors hover:underline">
                          {job.projectId.slice(0, 8)}
                        </Link>
                      </TableCell>
                      <TableCell>
                        <JobStatusBadge status={job.status} />
                      </TableCell>
                      <TableCell className="w-[30%]">
                        <div className="flex items-center gap-2">
                          <Progress value={job.progress * 100} className="h-2" />
                          <span className="text-xs text-muted-foreground w-8 text-right">{Math.round(job.progress * 100)}%</span>
                        </div>
                        {job.errorMessage && (
                          <p className="text-xs text-destructive mt-1 truncate max-w-[200px]" title={job.errorMessage}>
                            {job.errorMessage}
                          </p>
                        )}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {format(new Date(job.createdAt), "MMM d, HH:mm")}
                      </TableCell>
                      <TableCell className="text-right">
                        {job.status === "completed" && job.outputUrl && (
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0" asChild>
                            <a href={job.outputUrl} target="_blank" rel="noopener noreferrer" download>
                              <Download className="w-4 h-4" />
                            </a>
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}

function JobStatusBadge({ status }: { status: string }) {
  switch (status) {
    case "completed":
      return <Badge variant="outline" className="text-[#35F2A1] border-[#35F2A1]/30 bg-[#35F2A1]/10 font-normal">Completed</Badge>;
    case "rendering":
      return <Badge variant="outline" className="text-orange-400 border-orange-400/30 bg-orange-400/10 font-normal animate-pulse">Rendering</Badge>;
    case "queued":
      return <Badge variant="outline" className="text-primary border-primary/30 bg-primary/10 font-normal">Queued</Badge>;
    case "failed":
      return <Badge variant="outline" className="text-destructive border-destructive/30 bg-destructive/10 font-normal">Failed</Badge>;
    default:
      return <Badge variant="outline" className="text-muted-foreground border-muted-foreground/30 font-normal">{status}</Badge>;
  }
}