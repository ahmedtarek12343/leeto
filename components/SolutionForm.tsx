"use client";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { solutionSchema } from "@/schemas/solution.schema";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import z from "zod";
import { FieldGroup, Field, FieldError, FieldLabel } from "./ui/field";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { toast } from "sonner";

const SolutionForm = ({
  problemId,
  showSolutionForm,
  setShowSolutionForm,
}: {
  problemId: Id<"problems">;
  showSolutionForm: boolean;
  setShowSolutionForm: (value: boolean) => void;
}) => {
  const createSolution = useMutation(api.solutions.createSolution);
  const { handleSubmit, control } = useForm<z.infer<typeof solutionSchema>>({
    resolver: zodResolver(solutionSchema),
    defaultValues: {
      code: "",
      language: "JavaScript",
    },
  });

  const onSubmit = async (data: z.infer<typeof solutionSchema>) => {
    try {
      await createSolution({ ...data, problemId });
      toast.success("Solution submitted successfully");
      setShowSolutionForm(false);
    } catch (error) {
      toast.error("Something went wrong");
      console.error(error);
    }
  };

  return (
    <Dialog open={showSolutionForm} onOpenChange={setShowSolutionForm}>
      <DialogContent>
        {" "}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <DialogHeader>
            <DialogTitle>Submit Solution</DialogTitle>
          </DialogHeader>
          <div>
            <FieldGroup>
              <FieldLabel htmlFor="language">Language</FieldLabel>
              <Controller
                name="language"
                control={control}
                render={({ field, fieldState: { error, invalid } }) => (
                  <Field data-invalid={invalid}>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      aria-invalid={invalid}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select a language" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="JavaScript">JavaScript</SelectItem>
                        <SelectItem value="Python">Python</SelectItem>
                        <SelectItem value="TypeScript">TypeScript</SelectItem>
                        <SelectItem value="Java">Java</SelectItem>
                        <SelectItem value="C">C</SelectItem>
                        <SelectItem value="C++">C++</SelectItem>
                      </SelectContent>
                    </Select>
                    <FieldError errors={[error]} />
                  </Field>
                )}
              />
            </FieldGroup>
          </div>
          <div>
            <FieldGroup>
              <FieldLabel htmlFor="code">Code</FieldLabel>
              <Controller
                name="code"
                control={control}
                render={({ field, fieldState: { error, invalid } }) => (
                  <Field data-invalid={invalid}>
                    <Textarea
                      id="code"
                      {...field}
                      className="min-h-[200px] font-mono"
                      placeholder="Write your code here..."
                    />
                    {invalid && <FieldError errors={[error]} />}
                  </Field>
                )}
              />
            </FieldGroup>
          </div>{" "}
          <DialogFooter>
            <Button type="submit" className="w-full">
              Submit Solution
            </Button>
          </DialogFooter>{" "}
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default SolutionForm;
