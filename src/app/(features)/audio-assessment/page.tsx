import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Construction } from "lucide-react";

export default function AudioAssessmentPage() {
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
                    The Audio Reading Assessment tool is coming soon!
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                    This feature will allow students to read a passage aloud and receive instant feedback on their fluency. Stay tuned!
                </p>
            </CardContent>
        </Card>
    </div>
  );
}
