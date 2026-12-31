"use client";

import { CldUploadWidget } from "next-cloudinary";

import { clientEnv } from "@/lib/env/client";

interface PhotoUploadProps {
  readonly onUploaded: (url: string) => void;
  readonly onClose?: () => void;
  readonly children: (openPicker: () => void) => React.ReactElement;
}

/** Cloudinary's photo picker. `children` receives the function that opens it. */
export const PhotoUpload = ({
  onUploaded,
  onClose,
  children,
}: PhotoUploadProps) => (
  <CldUploadWidget
    uploadPreset={clientEnv.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
    options={{ maxFiles: 1 }}
    onSuccess={({ info }) => {
      if (info && typeof info === "object") onUploaded(info.secure_url);
    }}
    onClose={() => onClose?.()}
  >
    {({ open }) => children(() => open())}
  </CldUploadWidget>
);
