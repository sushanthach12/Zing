import type {
  FieldError as FormFieldError,
  UseFormRegisterReturn,
} from "react-hook-form";

import { CheckCircleIcon } from "@/components/icons";
import { Spinner } from "@/components/shared/spinner";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { UserAvatar } from "@/components/users";
import type { User } from "@/domain/entities/users/user";

interface NewGroupDialogViewProps {
  readonly isOpen: boolean;
  readonly onOpenChange: (isOpen: boolean) => void;
  readonly people: readonly User[];
  readonly selectedIds: readonly string[];
  readonly onToggle: (userId: string) => void;
  readonly nameField: UseFormRegisterReturn;
  readonly nameError: FormFieldError | undefined;
  readonly membersError: string | undefined;
  readonly isCreating: boolean;
  readonly onSubmit: React.FormEventHandler<HTMLFormElement>;
}

/** Form for naming a group and choosing its members. */
export const NewGroupDialogView = ({
  isOpen,
  onOpenChange,
  people,
  selectedIds,
  onToggle,
  nameField,
  nameError,
  membersError,
  isCreating,
  onSubmit,
}: NewGroupDialogViewProps) => (
  <Dialog open={isOpen} onOpenChange={onOpenChange}>
    <DialogContent className="sm:max-w-md">
      <form onSubmit={onSubmit} noValidate className="grid min-w-0 gap-6">
        <DialogHeader>
          <DialogTitle>New group</DialogTitle>
          <DialogDescription>
            Name the group and add at least 2 people.
          </DialogDescription>
        </DialogHeader>

        <FieldGroup className="gap-5">
          <Field data-invalid={Boolean(nameError)}>
            <FieldLabel htmlFor="group-name">Group name</FieldLabel>
            <Input
              id="group-name"
              placeholder="Weekend plans"
              autoComplete="off"
              aria-invalid={Boolean(nameError)}
              disabled={isCreating}
              {...nameField}
            />
            <FieldError errors={[nameError]} />
          </Field>

          <Field data-invalid={Boolean(membersError)}>
            <FieldLabel htmlFor="group-members">
              Members
              {selectedIds.length > 0 && (
                <span className="text-muted-foreground font-normal">
                  {selectedIds.length} selected
                </span>
              )}
            </FieldLabel>
            <Command className="h-56 rounded-md border">
              <CommandInput id="group-members" placeholder="Search people" />
              <CommandList>
                <CommandEmpty>No one matches that name.</CommandEmpty>
                <CommandGroup>
                  {people.map((person) => {
                    const isSelected = selectedIds.includes(person.id);
                    return (
                      <CommandItem
                        key={person.id}
                        value={person.id}
                        keywords={[person.name ?? ""]}
                        disabled={isCreating}
                        onSelect={() => onToggle(person.id)}
                      >
                        <UserAvatar user={person} size="sm" />
                        <span className="flex-1 truncate">{person.name}</span>
                        {isSelected && (
                          <>
                            <CheckCircleIcon className="text-primary size-5" />
                            <span className="sr-only">Selected</span>
                          </>
                        )}
                      </CommandItem>
                    );
                  })}
                </CommandGroup>
              </CommandList>
            </Command>
            {membersError && <FieldError>{membersError}</FieldError>}
          </Field>
        </FieldGroup>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={isCreating}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isCreating}>
            {isCreating && <Spinner />}
            Create group
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
);
