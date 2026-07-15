"use client";

import ImageUploadField from "@/components/admin/ImageUploadField";
import FormActions from "@/components/admin/FormActions";
import { inputClass, labelClass, fieldWrapperClass } from "@/components/admin/form-styles";
import type { Sponsor } from "@/lib/supabase/types";

export default function SponsorForm({
  action,
  sponsor,
}: {
  action: (formData: FormData) => Promise<void>;
  sponsor?: Sponsor | null;
}) {
  return (
    <form action={action} className="flex max-w-2xl flex-col gap-4">
      <div className={fieldWrapperClass}>
        <label htmlFor="name" className={labelClass}>
          Nombre
        </label>
        <input
          id="name"
          name="name"
          required
          defaultValue={sponsor?.name ?? ""}
          className={inputClass}
        />
      </div>

      <div className={fieldWrapperClass}>
        <label htmlFor="website_url" className={labelClass}>
          Web
        </label>
        <input
          id="website_url"
          name="website_url"
          type="url"
          placeholder="https://…"
          defaultValue={sponsor?.website_url ?? ""}
          className={inputClass}
        />
      </div>

      <div className={fieldWrapperClass}>
        <label htmlFor="tier" className={labelClass}>
          Nivel
        </label>
        <select id="tier" name="tier" defaultValue={sponsor?.tier ?? ""} className={inputClass}>
          <option value="">Sin nivel</option>
          <option value="oro">Oro</option>
          <option value="plata">Plata</option>
          <option value="bronce">Bronce</option>
        </select>
      </div>

      <ImageUploadField
        name="logo_url"
        label="Logo"
        folder="sponsors"
        defaultValue={sponsor?.logo_url}
      />

      <label className="mt-2 flex min-h-[44px] items-center gap-2 text-sm font-medium text-neutral-700">
        <input
          type="checkbox"
          name="active"
          defaultChecked={sponsor?.active ?? true}
          className="h-5 w-5 rounded border-neutral-300 text-club-navy focus:ring-club-navy"
        />
        Visible en la web pública
      </label>

      <FormActions cancelHref="/admin/patrocinadores" />
    </form>
  );
}
