import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Film, Code, Zap, Video } from "lucide-react";
import { motion } from "framer-motion";

export default function Landing() {
  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[50%] h-[50%] bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[100px] rounded-full" />
      </div>

      <header className="px-6 py-4 flex items-center justify-between z-10 border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="flex items-center gap-2 text-primary">
          <Film className="w-6 h-6" />
          <span className="font-bold tracking-tight text-lg">JSON Motion Studio</span>
        </div>
        <nav className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" className="text-muted-foreground hover:text-foreground">Dashboard</Button>
          </Link>
          <Link href="/generator">
            <Button>Open Studio</Button>
          </Link>
        </nav>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20 mb-4">
            <Zap className="w-4 h-4" />
            <span>Remotion-powered rendering engine</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]">
            Turn JSON into professional videos.
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Build dynamic videos from structured JSON prompts. No AI generation. Just precise JSON specs, instant previews, and deterministic MP4 exports.
          </p>

          <div className="flex items-center justify-center gap-4 pt-8">
            <Link href="/generator">
              <Button size="lg" className="h-12 px-8 text-lg group">
                <Code className="w-5 h-5 mr-2 group-hover:text-background" />
                Start Building
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" size="lg" className="h-12 px-8 text-lg border-border hover:bg-muted">
                View Dashboard
              </Button>
            </Link>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="w-full max-w-5xl mt-20 p-1 rounded-xl bg-gradient-to-b from-border to-background shadow-2xl shadow-primary/10"
        >
          <div className="bg-card rounded-lg overflow-hidden border border-border flex flex-col md:flex-row aspect-video md:aspect-[21/9]">
            <div className="flex-1 border-r border-border p-4 bg-[#1e1e1e] font-mono text-sm text-gray-300 relative">
              <div className="absolute top-2 right-4 text-xs text-gray-500">spec.json</div>
              <pre>
{`{
  "title": "Promo Video",
  "format": "landscape",
  "durationSeconds": 15,
  "scenes": [
    {
      "type": "TitleCard",
      "duration": 5,
      "props": {
        "text": "JSON Motion Studio"
      }
    }
  ]
}`}
              </pre>
            </div>
            <div className="flex-1 bg-background p-4 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+CjxyZWN0IHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0ibm9uZSI+PC9yZWN0Pgo8Y2lyY2xlIGN4PSIyIiBjeT0iMiIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIj48L2NpcmNsZT4KPC9zdmc+')] [mask-image:linear-gradient(to_bottom,white,transparent)]" />
              <div className="w-full max-w-[80%] aspect-video bg-card border border-primary/30 rounded shadow-[0_0_30px_rgba(0,212,255,0.15)] flex items-center justify-center">
                <Video className="w-12 h-12 text-primary/50" />
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}