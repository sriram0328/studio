
"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Search } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const formSchema = z.object({
  query: z.string().min(2, "Search query must be at least 2 characters long."),
});

type FormValues = z.infer<typeof formSchema>;

export default function ImageSearchPage() {
  const [searchUrl, setSearchUrl] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { query: "" },
  });

  const onSubmit = (data: FormValues) => {
    // This creates a search URL for Google Images. 
    // You can replace this with your Google Custom Search Engine URL.
    const baseUrl = "https://www.google.com/search";
    const params = new URLSearchParams({
        tbm: "isch", // Specifies image search
        q: data.query,
        "tbs": "isz:l", // large image size
    });
    setSearchUrl(`${baseUrl}?${params.toString()}`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <Card className="lg:col-span-1">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle className="font-headline">Classroom Image Search</CardTitle>
              <CardDescription>
                Find high-quality images for your lessons from the web.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isClient ? (
                  <FormField
                    control={form.control}
                    name="query"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Search for Images</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="e.g., Photosynthesis diagram"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
              ) : (
                <div className="space-y-2">
                  <Skeleton className="h-4 w-1/4" />
                  <Skeleton className="h-10 w-full" />
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={!isClient}>
                <Search className="mr-2 h-4 w-4" />
                Search Images
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <Card className="lg:col-span-2 min-h-[60vh]">
        <CardHeader>
          <CardTitle className="font-headline">Search Results</CardTitle>
          <CardDescription>
            Your image search results will be displayed below.
          </CardDescription>
        </CardHeader>
        <CardContent className="h-[calc(60vh-4rem)]">
          {searchUrl ? (
            <iframe
              src={searchUrl}
              title="Image Search Results"
              className="w-full h-full border-2 border-dashed rounded-lg"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-center text-muted-foreground bg-muted/50 rounded-lg">
              <p>Enter a search term to begin.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
