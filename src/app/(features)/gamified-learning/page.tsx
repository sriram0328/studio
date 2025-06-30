import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Construction } from "lucide-react";

export default function GamifiedLearningPage() {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
          <Card className="w-full max-w-md text-center">
            <CardHeader className="items-center">
                <div className="p-3 border rounded-full bg-amber-100 dark:bg-amber-900/50">
                    <Construction className="w-8 h-8 text-amber-500" />
                </div>
                <CardTitle className="font-headline pt-4">
                    Feature Under Construction
                </CardTitle>
                <CardDescription>
                    Gamified Learning Mini-Apps are coming soon!
                </CardDescription>
            </CardHeader>
              <CardContent>
                  <p className="text-muted-foreground">
                      This feature will let you generate simple, interactive games for your students based on vocabulary or other topics. Check back later!
                  </p>
              </CardContent>
          </Card>
      </div>
    );
  }
