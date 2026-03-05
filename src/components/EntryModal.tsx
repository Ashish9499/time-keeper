import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { z } from "zod";
import type { NewEntryFormData } from "@/types/timesheet";
import { Minus, Plus } from "lucide-react";

const entrySchema = z.object({
  projectName: z.string().min(1, "Project is required"),
  typeOfWork: z.string().min(1, "Type of work is required"),
  taskDescription: z.string().trim().min(1, "Task description is required").max(500, "Max 500 characters"),
  hours: z.number().min(0.5, "Minimum 0.5 hours").max(24, "Maximum 24 hours"),
});

interface EntryModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: NewEntryFormData) => void;
  initialData?: NewEntryFormData;
  mode?: "add" | "edit";
}

const projects = ["Project Alpha", "Project Beta", "Project Gamma"];
const workTypes = ["Development", "Bug fixes", "Design", "Testing", "Meetings"];

const EntryModal = ({ open, onClose, onSubmit, initialData, mode = "add" }: EntryModalProps) => {
  const [form, setForm] = useState<NewEntryFormData>(
    initialData ?? { projectName: "", typeOfWork: "", taskDescription: "", hours: 4 }
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = entrySchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    onSubmit(form);
    onClose();
    setForm({ projectName: "", typeOfWork: "", taskDescription: "", hours: 4 });
    setErrors({});
  };

  const adjustHours = (delta: number) => {
    setForm((prev) => ({ ...prev, hours: Math.max(0.5, Math.min(24, prev.hours + delta)) }));
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{mode === "edit" ? "Edit Entry" : "Add New Entry"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Select Project *</Label>
            <Select value={form.projectName} onValueChange={(v) => setForm((p) => ({ ...p, projectName: v }))}>
              <SelectTrigger>
                <SelectValue placeholder="Project Name" />
              </SelectTrigger>
              <SelectContent>
                {projects.map((p) => (
                  <SelectItem key={p} value={p}>{p}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.projectName && <p className="text-sm text-destructive">{errors.projectName}</p>}
          </div>

          <div className="space-y-2">
            <Label>Type of Work *</Label>
            <Select value={form.typeOfWork} onValueChange={(v) => setForm((p) => ({ ...p, typeOfWork: v }))}>
              <SelectTrigger>
                <SelectValue placeholder="Bug fixes" />
              </SelectTrigger>
              <SelectContent>
                {workTypes.map((w) => (
                  <SelectItem key={w} value={w}>{w}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.typeOfWork && <p className="text-sm text-destructive">{errors.typeOfWork}</p>}
          </div>

          <div className="space-y-2">
            <Label>Task description *</Label>
            <Textarea
              placeholder="Write text here ..."
              value={form.taskDescription}
              onChange={(e) => setForm((p) => ({ ...p, taskDescription: e.target.value }))}
              rows={4}
            />
            <p className="text-xs text-muted-foreground">A note for extra info</p>
            {errors.taskDescription && <p className="text-sm text-destructive">{errors.taskDescription}</p>}
          </div>

          <div className="space-y-2">
            <Label>Hours *</Label>
            <div className="flex items-center gap-2">
              <Button type="button" variant="outline" size="icon" onClick={() => adjustHours(-0.5)}>
                <Minus className="h-4 w-4" />
              </Button>
              <Input
                type="number"
                step="0.5"
                min="0.5"
                max="24"
                value={form.hours}
                onChange={(e) => setForm((p) => ({ ...p, hours: parseFloat(e.target.value) || 0 }))}
                className="w-20 text-center"
              />
              <Button type="button" variant="outline" size="icon" onClick={() => adjustHours(0.5)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {errors.hours && <p className="text-sm text-destructive">{errors.hours}</p>}
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="submit" className="flex-1">
              {mode === "edit" ? "Save changes" : "Add entry"}
            </Button>
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EntryModal;
