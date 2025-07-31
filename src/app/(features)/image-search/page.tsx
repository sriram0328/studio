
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
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { query: "" },
  });

  const onSubmit = (data: FormValues) => {
    const baseUrl = "https://www.google.com/search";
    const params = new URLSearchParams({
        tbm: "isch",
        q: data.query,
        "tbs": "isz:l", // This parameter filters for large images
    });
    // Open the search results in a new tab
    window.open(`${baseUrl}?${params.toString()}`, '_blank');
  };

  return (
    <div className="flex justify-center">
      <Card className="w-full max-w-2xl">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle className="font-headline">Classroom Image Search</CardTitle>
              <CardDescription>
                Find high-quality images for your lessons. Search results will open in a new tab.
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
                Search in New Tab
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}
