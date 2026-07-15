"use client";

import Image from "next/image";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { labelClass } from "@/components/admin/form-styles";

export default function ImageUploadField({
  name,
  label,
  folder,
  defaultValue,
}: {
  name: string;
  label: string;
  folder: string;
  defaultValue?: string | null;
}) {
  const [url, setUrl] = useState(defaultValue ?? "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);

    const supabase = createClient();
    const path = `${folder}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const { error: uploadError } = await supabase.storage.from("media").upload(path, file, {
      cacheControl: "3600",
    });

    if (uploadError) {
      setError("No se pudo subir la imagen.");
      setUploading(false);
      return;
    }

    const { data } = supabase.storage.from("media").getPublicUrl(path);
    setUrl(data.publicUrl);
    setUploading(false);
  }

  return (
    <div className="flex flex-col">
      <label className={labelClass}>{label}</label>
      <input type="hidden" name={name} value={url} />

      {url && (
        <div className="relative mb-2 h-32 w-32 overflow-hidden rounded-md border border-neutral-200 bg-neutral-50">
          <Image src={url} alt="" fill className="object-cover" />
        </div>
      )}

      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        disabled={uploading}
        className="text-sm text-neutral-600 file:mr-3 file:min-h-[44px] file:rounded-md file:border-0 file:bg-club-navy file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:opacity-90"
      />
      {uploading && <p className="mt-1 text-xs text-neutral-500">Subiendo…</p>}
      {error && <p className="mt-1 text-xs text-club-red">{error}</p>}
    </div>
  );
}
