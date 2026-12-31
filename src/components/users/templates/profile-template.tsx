"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";

import { PhotoUpload } from "@/components/shared/photo-upload";
import { useUpdateProfile } from "@/components/users/hooks/use-update-profile";
import { ProfileDialogView } from "@/components/users/views/profile-dialog-view";
import type { User } from "@/domain/entities/users/user";

const profileSchema = z.object({
  name: z.string().trim().min(1, "Enter your name"),
  image: z.string().nullable(),
});

interface ProfileTemplateProps {
  readonly currentUser: User;
  readonly isOpen: boolean;
  readonly onOpenChange: (isOpen: boolean) => void;
}

/** Edits the signed-in user's profile. */
export const ProfileTemplate = ({
  currentUser,
  isOpen,
  onOpenChange,
}: ProfileTemplateProps) => {
  const [isPicking, setIsPicking] = useState(false);
  const form = useForm({
    resolver: zodResolver(profileSchema),
    values: { name: currentUser.name ?? "", image: currentUser.image },
  });
  const image = useWatch({ control: form.control, name: "image" });
  const updateProfile = useUpdateProfile(() => onOpenChange(false));

  const handleOpenChange = (next: boolean) => {
    if (!next) form.reset();
    onOpenChange(next);
  };

  return (
    <PhotoUpload
      onUploaded={(url) => form.setValue("image", url, { shouldDirty: true })}
      onClose={() => setIsPicking(false)}
    >
      {(openPicker) => (
        <ProfileDialogView
          // An open modal blocks clicks on the photo picker, so it steps aside.
          isOpen={isOpen && !isPicking}
          onOpenChange={handleOpenChange}
          preview={{ ...currentUser, image }}
          nameField={form.register("name")}
          nameError={form.formState.errors.name}
          isSaving={updateProfile.isPending}
          onChangePhoto={() => {
            setIsPicking(true);
            openPicker();
          }}
          onSubmit={form.handleSubmit((values) => updateProfile.mutate(values))}
        />
      )}
    </PhotoUpload>
  );
};
