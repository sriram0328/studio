
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { generateDifferentiatedWorksheets } from "@/ai/flows/differentiated-worksheet-generator";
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
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Skeleton } from "@/components/ui/skeleton";

const formSchema = z.object({
  image: z.any().refine((files) => files?.length > 0, "An image is required."),
});

type FormValues = z.infer<typeof formSchema>;

type WorksheetOutput = {
  easyWorksheet: string;
  intermediateWorksheet: string;
  advancedWorksheet: string;
};

export default function DifferentiatedWorksheetsPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [worksheet, setWorksheet] = useState<WorksheetOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const handleFormSubmit = (data: FormValues) => {
    setIsLoading(true);
    setWorksheet(null);

    setTimeout(() => {
      const file = data.image[0];
      const reader = new FileReader();
    
      reader.onload = async () => {
        try {
          const dataUri = reader.result as string;
          const result = await generateDifferentiatedWorksheets({
            textbookPagePhotoDataUri: dataUri,
          });
          setWorksheet(result);
        } catch (error) {
          console.error(error);
          toast({
            variant: "destructive",
            title: "Error",
            description: "Failed to generate worksheets. Please try again.",
          });
        } finally {
          setIsLoading(false);
        }
      };

      reader.onerror = (error) => {
        console.error("Error reading file:", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to read the image file.",
        });
        setIsLoading(false);
      };

      reader.readAsDataURL(file);
    }, 0);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card>
        <form onSubmit={form.handleSubmit(handleFormSubmit)}>
          <CardHeader>
            <CardTitle className="font-headline">Differentiated Worksheets</CardTitle>
            <CardDescription>
              Upload a photo of a textbook page to generate worksheets for different learning levels.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="image">Textbook Page Photo</Label>
              <Input
                id="image"
                type="file"
                accept="image/*"
                {...form.register("image")}
                disabled={isLoading}
              />
              {form.formState.errors.image && (
                <p className="text-sm font-medium text-destructive">
                  {form.formState.errors.image.message as string}
                </p>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                "Generate Worksheets"
              )}
            </Button>
          </CardFooter>
        </form>
      </Card>
      
      {isLoading && !worksheet && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Generating...</CardTitle>
            <CardDescription>AI is analyzing the page and creating worksheets.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
             <div className="space-y-2">
                <Skeleton className="h-6 w-1/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
             </div>
             <div className="space-y-2">
                <Skeleton className="h-6 w-1/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
             </div>
             <div className="space-y-2">
                <Skeleton className="h-6 w-1/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
             </div>
          </CardContent>
        </Card>
      )}

      {worksheet && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Generated Worksheets</CardTitle>
            <CardDescription>
              Here are three worksheets based on the provided image.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>Easy</AccordionTrigger>
                <AccordionContent className="whitespace-pre-wrap text-sm">
                  {worksheet.easyWorksheet}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Intermediate</AccordionTrigger>
                <AccordionContent className="whitespace-pre-wrap text-sm">
                  {worksheet.intermediateWorksheet}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Advanced</AccordionTrigger>
                <AccordionContent className="whitespace-pre-wrap text-sm">
                  {worksheet.advancedWorksheet}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
