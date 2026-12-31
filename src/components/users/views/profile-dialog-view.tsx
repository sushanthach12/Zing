import type {
  FieldError as FormFieldError,
  UseFormRegisterReturn,
} from "react-hook-form";

import { Spinner } from "@/components/shared/spinner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { UserAvatar } from "@/components/users/components/user-avatar";
import type { User } from "@/domain/entities/users/user";

interface ProfileDialogViewProps {
  readonly isOpen: boolean;
  readonly onOpenChange: (isOpen: boolean) => void;
  readonly preview: Pick<User, "name" | "email" | "image">;
  readonly nameField: UseFormRegisterReturn;
  readonly nameError: FormFieldError | undefined;
  readonly isSaving: boolean;
  readonly onChangePhoto: () => void;
  readonly onSubmit: React.FormEventHandler<HTMLFormElement>;
}

/** Form for the user's own name and photo. */
export const ProfileDialogView = ({
  isOpen,
  onOpenChange,
  preview,
  nameField,
  nameError,
  isSaving,
  onChangePhoto,
  onSubmit,
}: ProfileDialogViewProps) => (
  <Dialog open={isOpen} onOpenChange={onOpenChange}>
    <DialogContent className="sm:max-w-md">
      <form onSubmit={onSubmit} noValidate className="grid gap-6">
        <DialogHeader>
          <DialogTitle>Your profile</DialogTitle>
          <DialogDescription>
            Everyone on Zing sees this name and photo.
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center gap-4">
          <UserAvatar user={preview} size="lg" />
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isSaving}
            onClick={onChangePhoto}
          >
            Change photo
          </Button>
        </div>

        <Field data-invalid={Boolean(nameError)}>
          <FieldLabel htmlFor="profile-name">Name</FieldLabel>
          <Input
            id="profile-name"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(nameError)}
            disabled={isSaving}
            {...nameField}
          />
          <FieldError errors={[nameError]} />
        </Field>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={isSaving}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isSaving}>
            {isSaving && <Spinner />}
            Save changes
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
);
