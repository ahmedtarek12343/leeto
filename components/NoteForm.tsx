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
import { noteSchema } from "@/schemas/notes.schema";

const NoteForm = ({
  problemId,
  showNoteForm,
  setShowNoteForm,
}: {
  problemId: Id<"problems">;
  showNoteForm: boolean;
  setShowNoteForm: (value: boolean) => void;
}) => {
  const createNote = useMutation(api.notes.AddNote);
  const { handleSubmit, control } = useForm<z.infer<typeof noteSchema>>({
    resolver: zodResolver(noteSchema),
    defaultValues: {
      body: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof noteSchema>) => {
    try {
      await createNote({ ...data, problemId });
      toast.success("Note added successfully");
      setShowNoteForm(false);
    } catch (error) {
      toast.error("Something went wrong");
      console.error(error);
    }
  };

  return (
    <Dialog open={showNoteForm} onOpenChange={setShowNoteForm}>
      <DialogContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <DialogHeader>
            <DialogTitle>Add Note</DialogTitle>
          </DialogHeader>
          <div>
            <FieldGroup>
              <FieldLabel htmlFor="body">
                add anything that you think is important
              </FieldLabel>
              <Controller
                name="body"
                control={control}
                render={({ field, fieldState: { error, invalid } }) => (
                  <Field data-invalid={invalid}>
                    <Textarea
                      id="body"
                      {...field}
                      className="min-h-[200px] font-mono"
                      placeholder="Write your note here..."
                    />
                    {invalid && <FieldError errors={[error]} />}
                  </Field>
                )}
              />
            </FieldGroup>
          </div>{" "}
          <DialogFooter>
            <Button type="submit" className="w-full">
              Submit Note
            </Button>
          </DialogFooter>{" "}
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default NoteForm;
