"use client";

import { useRef } from "react";
import ImageUploadField from "@/components/admin/ImageUploadField";
import { inputClass, labelClass, fieldWrapperClass } from "@/components/admin/form-styles";

export default function AddImageForm({
  action,
}: {
  action: (formData: FormData) => Promise<void>;
}) {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form
      ref={formRef}
      action={async (formData) => {
        await action(formData);
        formRef.current?.reset();
      }}
      className="flex flex-col gap-3 rounded-xl border border-dashed border-neutral-300 bg-neutral-50 p-4"
    >
      <ImageUploadField name="image_url" label="Nueva foto" folder="gallery" />
      <div className={fieldWrapperClass}>
        <label htmlFor="caption" className={labelClass}>
          Pie de foto (opcional)
        </label>
        <input id="caption" name="caption" className={inputClass} />
      </div>
      <button
        type="submit"
        className="min-h-[44px] w-fit rounded-md bg-club-navy px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
      >
        Añadir foto al álbum
      </button>
    </form>
  );
}
