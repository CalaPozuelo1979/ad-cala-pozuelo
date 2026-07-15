"use client";

import ImageUploadField from "@/components/admin/ImageUploadField";
import FormActions from "@/components/admin/FormActions";
import { inputClass, labelClass, fieldWrapperClass } from "@/components/admin/form-styles";
import type { Player } from "@/lib/supabase/types";

const POSITIONS = ["Portero", "Defensa", "Centrocampista", "Delantero"];

export default function PlayerForm({
  action,
  player,
}: {
  action: (formData: FormData) => Promise<void>;
  player?: Player | null;
}) {
  return (
    <form action={action} className="flex max-w-2xl flex-col gap-4">
      <div className={fieldWrapperClass}>
        <label htmlFor="full_name" className={labelClass}>
          Nombre completo
        </label>
        <input
          id="full_name"
          name="full_name"
          required
          defaultValue={player?.full_name ?? ""}
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className={fieldWrapperClass}>
          <label htmlFor="squad_number" className={labelClass}>
            Dorsal
          </label>
          <input
            id="squad_number"
            name="squad_number"
            type="number"
            min={0}
            defaultValue={player?.squad_number ?? ""}
            className={inputClass}
          />
        </div>

        <div className={fieldWrapperClass}>
          <label htmlFor="position" className={labelClass}>
            Posición
          </label>
          <select
            id="position"
            name="position"
            defaultValue={player?.position ?? ""}
            className={inputClass}
          >
            <option value="">—</option>
            {POSITIONS.map((pos) => (
              <option key={pos} value={pos}>
                {pos}
              </option>
            ))}
          </select>
        </div>
      </div>

      <ImageUploadField
        name="photo_url"
        label="Foto"
        folder="players"
        defaultValue={player?.photo_url}
      />

      <div className={fieldWrapperClass}>
        <label htmlFor="bio" className={labelClass}>
          Biografía
        </label>
        <textarea
          id="bio"
          name="bio"
          rows={4}
          defaultValue={player?.bio ?? ""}
          className={inputClass}
        />
      </div>

      <label className="mt-2 flex min-h-[44px] items-center gap-2 text-sm font-medium text-neutral-700">
        <input
          type="checkbox"
          name="active"
          defaultChecked={player?.active ?? true}
          className="h-5 w-5 rounded border-neutral-300 text-club-navy focus:ring-club-navy"
        />
        Activo en la plantilla pública
      </label>

      <FormActions cancelHref="/admin/jugadores" />
    </form>
  );
}
