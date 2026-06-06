import { useState, useEffect, useRef } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import Editor from "@monaco-editor/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  useGetProject, 
  useCreateProject, 
  useUpdateProject, 
  useStartRender, 
  useGetJob,
  getGetProjectQueryKey
} from "@workspace/api-client-react";
import { validateJsonSpec } from "@/lib/zod-schema";
import { JSON_TEMPLATES } from "@/lib/json-templates";
import { Play, Save, Video, Code, AlertCircle, CheckCircle2, Loader2, Download, FileJson } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useParams, useLocation } from "wouter";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import { useQueryClient } from "@tanstack/react-query";

export default function Generator() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const id = params.id;
  const isEditing = !!id;
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [title, setTitle] = useState("Untitled Project");
  const [jsonSpec, setJsonSpec] = useState(JSON_TEMPLATES[0].json);
  const [validationErrors, setValidationErrors] = useState<{path: string, message: string}[]>([]);
  const [isValid, setIsValid] = useState(true);
  const [parsedSpec, setParsedSpec] = useState<any>(null);
  const [activeJobId, setActiveJobId] = useState<string | null>(null);

  // Queries & Mutations
  const { data: project, isLoading: isLoadingProject } = useGetProject(id as string, {
    query: { enabled: !!id, queryKey: getGetProjectQueryKey(id as string) }
  });

  const createProject = useCreateProject();
  const updateProject = useUpdateProject();
  const startRender = useStartRender();

  // Job Polling
  const { data: job } = useGetJob(activeJobId as string, {
    query: { 
      enabled: !!activeJobId,
      refetchInterval: (data: any) => {
        if (!data) return 3000;
        if (data.status === "completed" || data.status === "failed") return false;
        return 3000;
      }
    }
  });

  const initRef = useRef<string | null>(null);

  // Initialize from project
  useEffect(() => {
    if (project && isEditing && initRef.current !== project.id) {
      initRef.current = project.id;
      setTitle(project.title);
      setJsonSpec(project.jsonSpec);
      validate(project.jsonSpec);
    }
  }, [project, isEditing]);

  // Initial validation
  useEffect(() => {
    if (!isEditing) {
      validate(jsonSpec);
    }
  }, []);

  const validate = (value: string) => {
    const result = validateJsonSpec(value);
    setIsValid(result.valid);
    setValidationErrors(result.errors);
    if (result.valid) {
      setParsedSpec(result.data);
    } else {
      setParsedSpec(null);
    }
    return result;
  };

  const handleEditorChange = (value: string | undefined) => {
    if (value !== undefined) {
      setJsonSpec(value);
      validate(value);
    }
  };

  const handleSave = () => {
    const result = validate(jsonSpec);
    if (!result.valid) {
      toast({
        title: "Validation Error",
        description: "Cannot save. Please fix the JSON errors first.",
        variant: "destructive"
      });
      return;
    }

    if (isEditing) {
      updateProject.mutate({ id: id as string, data: { title, jsonSpec } }, {
        onSuccess: (data) => {
          queryClient.setQueryData(getGetProjectQueryKey(id as string), data);
          toast({ title: "Project saved successfully" });
        }
      });
    } else {
      createProject.mutate({ data: { title, jsonSpec } }, {
        onSuccess: (data) => {
          toast({ title: "Project created successfully" });
          setLocation(`/editor/${data.id}`);
        }
      });
    }
  };

  const handleRender = () => {
    if (!isEditing) {
      toast({
        title: "Save Required",
        description: "Please save the project before rendering.",
      });
      return;
    }

    startRender.mutate({ id: id as string }, {
      onSuccess: (data) => {
        setActiveJobId(data.id);
        toast({ title: "Render started", description: "Job queued successfully." });
      }
    });
  };

  const loadTemplate = (template: typeof JSON_TEMPLATES[0]) => {
    setJsonSpec(template.json);
    validate(template.json);
    toast({ title: `Loaded template: ${template.name}` });
  };

  if (isLoadingProject && isEditing) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-full">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="flex flex-col h-[100dvh]">
        {/* Toolbar */}
        <header className="h-14 border-b border-border bg-card/80 backdrop-blur flex items-center justify-between px-4 shrink-0">
          <div className="flex items-center gap-4">
            <Input 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-64 h-8 bg-transparent border-transparent hover:border-border focus:border-primary px-2 font-medium"
            />
            {isValid ? (
              <Badge variant="outline" className="text-[#35F2A1] border-[#35F2A1]/30 bg-[#35F2A1]/10">
                <CheckCircle2 className="w-3 h-3 mr-1" /> Valid JSON
              </Badge>
            ) : (
              <Badge variant="outline" className="text-destructive border-destructive/30 bg-destructive/10">
                <AlertCircle className="w-3 h-3 mr-1" /> Invalid
              </Badge>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-8">
                  <FileJson className="w-4 h-4 mr-2" />
                  Load Template
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                {JSON_TEMPLATES.map((t, i) => (
                  <DropdownMenuItem key={i} onClick={() => loadTemplate(t)} className="flex flex-col items-start py-2">
                    <span className="font-medium">{t.name}</span>
                    <span className="text-xs text-muted-foreground">{t.description}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button size="sm" variant="outline" className="h-8" onClick={handleSave} disabled={createProject.isPending || updateProject.isPending}>
              {createProject.isPending || updateProject.isPending ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Save className="w-4 h-4 mr-2" />
              )}
              Save
            </Button>
            
            <Button size="sm" className="h-8" onClick={handleRender} disabled={!isValid || startRender.isPending || (job && job.status === "rendering")}>
              {startRender.isPending ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Play className="w-4 h-4 mr-2" />
              )}
              Render MP4
            </Button>
          </div>
        </header>

        {/* Workspace */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Pane - Editor */}
          <div className="w-1/2 flex flex-col border-r border-border bg-[#1e1e1e]">
            <div className="flex-1 min-h-0 relative">
              <Editor
                height="100%"
                defaultLanguage="json"
                theme="vs-dark"
                value={jsonSpec}
                onChange={handleEditorChange}
                options={{
                  minimap: { enabled: false },
                  formatOnPaste: true,
                  fontSize: 14,
                  fontFamily: "'Space Mono', 'Menlo', monospace",
                  padding: { top: 16, bottom: 16 },
                  scrollBeyondLastLine: false,
                  wordWrap: "on",
                }}
              />
            </div>
            
            {/* Validation Panel */}
            {!isValid && (
              <div className="shrink-0 max-h-48 overflow-y-auto border-t border-destructive/30 bg-destructive/5 p-4 text-sm font-mono">
                <h3 className="text-destructive font-bold mb-2 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" /> Validation Errors
                </h3>
                <ul className="space-y-1 text-destructive/90">
                  {validationErrors.map((err, i) => (
                    <li key={i}>
                      <span className="font-bold opacity-75">[{err.path}]</span> {err.message}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Pane - Preview */}
          <div className="w-1/2 flex flex-col bg-background relative">
            <div className="flex-1 flex items-center justify-center p-8 overflow-hidden">
              <div className="w-full max-w-2xl relative flex flex-col items-center">
                {/* Simulated Video Preview */}
                <div 
                  className={`w-full bg-card border ${isValid ? 'border-border' : 'border-destructive/30'} rounded-lg shadow-2xl flex items-center justify-center relative overflow-hidden transition-all duration-500`}
                  style={{
                    aspectRatio: parsedSpec?.format === 'vertical' ? '9/16' : parsedSpec?.format === 'square' ? '1/1' : '16/9',
                    maxHeight: 'calc(100vh - 250px)'
                  }}
                >
                  {/* Decorative preview elements */}
                  {isValid && parsedSpec ? (
                    <>
                      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,.2)_50%,transparent_75%,transparent_100%)] bg-[length:250%_250%] animate-[gradient_3s_linear_infinite]" />
                      <div className="z-10 flex flex-col items-center gap-4 text-center p-6">
                        <Video className="w-12 h-12 text-primary opacity-50" />
                        <div>
                          <h3 className="text-lg font-medium text-foreground">{parsedSpec.title || title}</h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {parsedSpec.scenes?.length || 0} Scenes • {parsedSpec.durationSeconds || 0}s • {parsedSpec.format}
                          </p>
                        </div>
                        <div className="mt-4 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs text-primary font-medium tracking-wide">
                          PREVIEW READY
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center text-muted-foreground/50">
                      <Code className="w-12 h-12 mb-4" />
                      <p>Awaiting valid JSON spec</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Render Status Footer */}
            {job && (
              <div className="shrink-0 border-t border-border bg-card p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">Render Status</span>
                    {job.status === 'rendering' || job.status === 'queued' ? (
                      <Badge variant="outline" className="text-orange-400 border-orange-400/30 bg-orange-400/10 animate-pulse font-normal h-5">
                        {job.status === 'queued' ? 'Queued' : 'Rendering'}
                      </Badge>
                    ) : job.status === 'completed' ? (
                      <Badge variant="outline" className="text-[#35F2A1] border-[#35F2A1]/30 bg-[#35F2A1]/10 font-normal h-5">
                        Completed
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-destructive border-destructive/30 bg-destructive/10 font-normal h-5">
                        Failed
                      </Badge>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">ID: {job.id.slice(0, 8)}</span>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex-1 relative">
                    <Progress value={job.progress} className="h-2" />
                  </div>
                  <span className="text-sm font-medium w-12 text-right">{Math.round(job.progress)}%</span>
                  
                  {job.status === 'completed' && job.outputUrl && (
                    <Button size="sm" className="h-8" asChild>
                      <a href={job.outputUrl} target="_blank" rel="noopener noreferrer" download>
                        <Download className="w-4 h-4 mr-2" /> Download MP4
                      </a>
                    </Button>
                  )}
                </div>
                {job.errorMessage && (
                  <p className="text-xs text-destructive mt-2">{job.errorMessage}</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}