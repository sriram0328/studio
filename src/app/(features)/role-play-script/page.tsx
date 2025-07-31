
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { generateRolePlayScript } from "@/ai/flows/role-play-script-creator";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { GeneratingLoader } from "@/components/ui/generating-loader";

const formSchema = z.object({
  topic: z.string().min(5, "Topic must be at least 5 characters long."),
  characters: z.string().min(3, "Please define at least one character."),
  setting: z.string().min(5, "Setting must be at least 5 characters long."),
  language: z.string({ required_error: "Please select a language." }),
});

type FormValues = z.infer<typeof formSchema>;

export default function RolePlayScriptPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [generatedScript, setGeneratedScript] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: "",
      characters: "",
      setting: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    setIsLoading(true);
    setGeneratedScript(null);
    setTimeout(async () => {
      try {
        const result = await generateRolePlayScript(data);
        setGeneratedScript(result);
      } catch (error: any) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error Generating Script",
          description: error.message || "An unexpected error occurred. Please try again.",
        });
      } finally {
        setIsLoading(false);
      }
    }, 0);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle className="font-headline">Role-Play Script Creator</CardTitle>
              <CardDescription>
                Create a script for an educational role-play scenario.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="topic"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Topic / Learning Objective</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., How to politely ask for directions."
                        {...field}
                        disabled={isLoading}
                        rows={2}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="characters"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Characters</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., Tourist, Police Officer"
                        {...field}
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="setting"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Setting / Context</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., On a busy street corner in a new city."
                        {...field}
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="language"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Language</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoading}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a language" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="English">English</SelectItem>
                        <SelectItem value="Hindi">Hindi</SelectItem>
                        <SelectItem value="Marathi">Marathi</SelectItem>
                        <SelectItem value="Tamil">Tamil</SelectItem>
                        <SelectItem value="Telugu">Telugu</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating Script...
                  </>
                ) : (
                  "Generate Script"
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <Card className="min-h-[400px]">
        <CardHeader>
          <CardTitle className="font-headline">Generated Script</CardTitle>
          <CardDescription>Your role-play script will appear here.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && <GeneratingLoader>Writing your script...</GeneratingLoader>}
          {generatedScript && (
            <div className="markdown-content text-sm p-4 bg-muted/50 rounded-lg max-h-[60vh] overflow-y-auto">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{generatedScript}</ReactMarkdown>
            </div>
          )}
          {!isLoading && !generatedScript && (
            <div className="flex items-center justify-center h-48 text-center text-muted-foreground">
              <p>Waiting for script details...</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
