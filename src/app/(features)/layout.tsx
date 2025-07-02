
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowLeft,
  BookText,
  BotMessageSquare,
  FileImage,
  Home,
  LayoutGrid,
  ListTodo,
  Mic,
  MicOff,
  Puzzle,
  Sparkles,
  Volume2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { useSpeechToText } from "@/hooks/use-speech-to-text";
import { useState, useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";

const menuItems = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/hyperlocal-content", label: "Hyperlocal Content", icon: BookText },
  { href: "/differentiated-worksheets", label: "Worksheets", icon: LayoutGrid },
  { href: "/knowledge-assistant", label: "Knowledge Assistant", icon: BotMessageSquare },
  { href: "/visual-aid", label: "Visual Aids", icon: FileImage },
  { href: "/lesson-planner", label: "Lesson Planner", icon: ListTodo },
  { href: "/audio-assessment", label: "Audio Assessment", icon: Volume2 },
  { href: "/gamified-learning", label: "Learning Games", icon: Puzzle },
];

const featureRoutes: { [key: string]: string } = {
  dashboard: "/",
  "hyperlocal content": "/hyperlocal-content",
  worksheets: "/differentiated-worksheets",
  "differentiated worksheets": "/differentiated-worksheets",
  "knowledge assistant": "/knowledge-assistant",
  "visual aids": "/visual-aid",
  "visual aid": "/visual-aid",
  "lesson planner": "/lesson-planner",
  "audio assessment": "/audio-assessment",
  "learning games": "/gamified-learning",
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const { toast } = useToast();

  const wasListeningRef = useRef(false);
  const transcriptRef = useRef("");
  transcriptRef.current = transcript;

  const { startListening, stopListening, hasRecognitionSupport } = useSpeechToText({
    onTranscript: setTranscript,
    onListen: setIsListening,
  });

  useEffect(() => {
    // Process command only when listening has just stopped
    if (wasListeningRef.current && !isListening) {
      const finalTranscript = transcriptRef.current.trim();

      if (finalTranscript) {
        const lowerTranscript = finalTranscript.toLowerCase();

        if (lowerTranscript.startsWith("hey sriha")) {
          const command = lowerTranscript.replace("hey sriha", "").trim();

          toast({
            title: "Processing Command...",
            description: `I heard: "${finalTranscript}"`,
          });

          let targetRoute: string | null = null;
          let matchedFeature: string | null = null;

          // Find the longest matching feature from the routes to improve accuracy
          for (const featureName of Object.keys(featureRoutes)) {
            if (command.includes(featureName)) {
              if (!matchedFeature || featureName.length > matchedFeature.length) {
                targetRoute = featureRoutes[featureName];
                matchedFeature = featureName;
              }
            }
          }

          if (targetRoute) {
            router.push(targetRoute);
          } else {
            toast({
              variant: "destructive",
              title: "Unknown Command",
              description: `I didn't recognize a feature in your command. Try "Hey Sriha, open worksheets".`,
            });
          }
        }
      }
      // Reset transcript for the next time
      setTranscript("");
    }

    // Update the ref for the next render cycle
    wasListeningRef.current = isListening;
  }, [isListening, router, toast]);

  const handleGlobalListenClick = () => {
    if (isListening) {
      stopListening();
    } else {
      setTranscript("");
      startListening();
    }
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-semibold tracking-tighter font-headline">
              Sriha
            </h1>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  asChild
                  isActive={
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href))
                  }
                  tooltip={{
                    children: item.label,
                    side: "right",
                  }}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="md:hidden" />
            {pathname !== "/" && (
              <Button variant="outline" size="sm" asChild>
                <Link href="/">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Dashboard
                </Link>
              </Button>
            )}
          </div>
          {hasRecognitionSupport && (
            <div className="flex items-center gap-2">
              {isListening && <p className="text-sm text-muted-foreground animate-pulse">Listening...</p>}
              <Button
                variant={isListening ? "destructive" : "outline"}
                size="icon"
                onClick={handleGlobalListenClick}
                title="Activate Voice Commands"
              >
                {isListening ? <MicOff /> : <Mic />}
                <span className="sr-only">
                  {isListening ? "Stop listening" : "Start listening"}
                </span>
              </Button>
            </div>
          )}
        </header>
        <main className="p-4 bg-background lg:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
