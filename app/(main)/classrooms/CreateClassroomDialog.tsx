"use client";

import { useState } from "react";
import Cookies from "js-cookie";
import toast from "react-hot-toast";

import useRequests from "@/components/utils/UseRequests";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  afterSubmit: () => void;
}

const initialForm = () => ({
  code: "",
  name: "",
  description: "",
  branchId: Number(Cookies.get("branchId")) || undefined,
  createdBy: Cookies.get("userId") ?? "",
});

export default function CreateClassroomDialog({
  open,
  onOpenChange,
  afterSubmit,
}: Props) {
  const { httpAuthPostAsync } = useRequests();

  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(initialForm());

  const updateField = (
    key: keyof typeof form,
    value: string | number | undefined
  ) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const reset = () => {
    setForm(initialForm());
  };

  const handleSubmit = async () => {
    if (!form.name.trim()) {
      toast.error("Classroom name is required.");
      return;
    }

    try {
      setLoading(true);

      const res = await httpAuthPostAsync("classrooms", form);

      if (!res.id) {
        toast.error(res.message || "Unable to create classroom.");
        console.error(res);
        return;
      }

      toast.success("Classroom created successfully.");

      reset();
      afterSubmit();
      onOpenChange(false);
    } catch (error: any) {
      console.error(JSON.stringify(error.data.response));
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!value) reset();
        onOpenChange(value);
      }}
    >
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Create Classroom</DialogTitle>

          <DialogDescription>
            Fill in the information below to create a new classroom.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 py-2">
          <div className="space-y-2">
            <Label htmlFor="code">Code</Label>

            <Input
              id="code"
              placeholder="CLS-001"
              value={form.code}
              onChange={(e) => updateField("code", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">
              Name <span className="text-red-500">*</span>
            </Label>

            <Input
              id="name"
              placeholder="JHS 1A"
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>

            <Textarea
              id="description"
              rows={4}
              placeholder="Junior High School Class 1A"
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            disabled={loading}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>

          <Button
            disabled={loading}
            onClick={handleSubmit}
          >
            {loading ? "Creating..." : "Create Classroom"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}