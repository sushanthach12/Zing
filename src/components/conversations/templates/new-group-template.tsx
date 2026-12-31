"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";

import { useCreateGroup } from "@/components/conversations/hooks/use-conversation-actions";
import { NewGroupDialogView } from "@/components/conversations/views/new-group-dialog-view";
import type { User } from "@/domain/entities/users/user";

const groupSchema = z.object({
  name: z.string().trim().min(1, "Enter a group name"),
  memberIds: z.array(z.string()).min(2, "Add at least 2 people"),
});

interface NewGroupTemplateProps {
  readonly people: readonly User[];
  readonly isOpen: boolean;
  readonly onOpenChange: (isOpen: boolean) => void;
}

/** Creates a group chat. */
export const NewGroupTemplate = ({
  people,
  isOpen,
  onOpenChange,
}: NewGroupTemplateProps) => {
  const form = useForm<z.infer<typeof groupSchema>>({
    resolver: zodResolver(groupSchema),
    defaultValues: { name: "", memberIds: [] },
  });
  const memberIds = useWatch({ control: form.control, name: "memberIds" });

  const handleOpenChange = (next: boolean) => {
    if (!next) form.reset();
    onOpenChange(next);
  };
  const createGroup = useCreateGroup(() => handleOpenChange(false));

  const toggleMember = (userId: string) =>
    form.setValue(
      "memberIds",
      memberIds.includes(userId)
        ? memberIds.filter((id) => id !== userId)
        : [...memberIds, userId],
      { shouldValidate: form.formState.isSubmitted },
    );

  return (
    <NewGroupDialogView
      isOpen={isOpen}
      onOpenChange={handleOpenChange}
      people={people}
      selectedIds={memberIds}
      onToggle={toggleMember}
      nameField={form.register("name")}
      nameError={form.formState.errors.name}
      membersError={form.formState.errors.memberIds?.message}
      isCreating={createGroup.isPending}
      onSubmit={form.handleSubmit((values) => createGroup.mutate(values))}
    />
  );
};
