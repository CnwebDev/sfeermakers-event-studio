import { useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { IMAGE_BUCKET, imageTypes, imageUploadError } from "@/lib/managed-images";

/** Track only new concept uploads; never delete previously saved/shared images. */
export function useImageUploads() {
  const paths = useRef<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const busy = useRef(false);
  const upload = async (file: File) => {
    const validation = imageUploadError(file);
    if (validation) throw new Error(validation);
    if (busy.current) throw new Error("Wacht tot de afbeelding is geüpload.");
    busy.current = true; setUploading(true);
    try {
      const ext = imageTypes[file.type as keyof typeof imageTypes];
      const path = `cards/${crypto.randomUUID()}.${ext}`;
      const { error } = await supabase.storage.from(IMAGE_BUCKET).upload(path, file, { contentType: file.type });
      if (error) throw new Error("Uploaden is mislukt. Probeer het opnieuw.");
      paths.current.push(path);
      return `storage:${path}`;
    } finally { busy.current = false; setUploading(false); }
  };
  const cleanup = async (keep = "") => {
    const unused = paths.current.filter(path => `storage:${path}` !== keep);
    // A saved image must never be deleted later by a failed concept cleanup.
    paths.current = unused;
    if (!unused.length) return;
    const { error } = await supabase.storage.from(IMAGE_BUCKET).remove(unused);
    if (!error) paths.current = [];
  };
  return { upload, cleanup, uploading, isBusy: () => busy.current };
}