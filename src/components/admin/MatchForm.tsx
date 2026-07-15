"use client";

import FormActions from "@/components/admin/FormActions";
import { inputClass, labelClass, fieldWrapperClass } from "@/components/admin/form-styles";
import type { Match } from "@/lib/supabase/types";

function toDateTimeLocal(value: string | null) {
  if (!value) return "";
  const date = new Date(value);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours(),
  )}:${pad(date.getMinutes())}`;
}

export default function MatchForm({
  action,
  match,
}: {
  action: (formData: FormData) => Promise<void>;
  match?: Match | null;
}) {
  return (
    <form action={action} className="flex max-w-2xl flex-col gap-4">
      <div className={fieldWrapperClass}>
        <label htmlFor="opponent" className={labelClass}>
          Rival
        </label>
        <input
          id="opponent"
          name="opponent"
          required
          defaultValue={match?.opponent ?? ""}
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className={fieldWrapperClass}>
          <label htmlFor="match_date" className={labelClass}>
            Fecha y hora
          </label>
          <input
            id="match_date"
            name="match_date"
            type="datetime-local"
            required
            defaultValue={toDateTimeLocal(match?.match_date ?? null)}
            className={inputClass}
          />
        </div>

        <div className={fieldWrapperClass}>
          <label htmlFor="competition" className={labelClass}>
            Competición
          </label>
          <input
            id="competition"
            name="competition"
            defaultValue={match?.competition ?? ""}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className={fieldWrapperClass}>
          <label htmlFor="location" className={labelClass}>
            Lugar
          </label>
          <input
            id="location"
            name="location"
            defaultValue={match?.location ?? ""}
            className={inputClass}
          />
        </div>

        <div className={fieldWrapperClass}>
          <label htmlFor="home_away" className={labelClass}>
            Local / Visitante
          </label>
          <select
            id="home_away"
            name="home_away"
            defaultValue={match?.home_away ?? ""}
            className={inputClass}
          >
            <option value="">—</option>
            <option value="local">Local</option>
            <option value="visitante">Visitante</option>
          </select>
        </div>
      </div>

      <div className={fieldWrapperClass}>
        <label htmlFor="status" className={labelClass}>
          Estado
        </label>
        <select
          id="status"
          name="status"
          defaultValue={match?.status ?? "programado"}
          className={inputClass}
        >
          <option value="programado">Programado</option>
          <option value="jugado">Jugado</option>
          <option value="aplazado">Aplazado</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className={fieldWrapperClass}>
          <label htmlFor="our_score" className={labelClass}>
            Goles A.D. Cala Pozuelo
          </label>
          <input
            id="our_score"
            name="our_score"
            type="number"
            min={0}
            defaultValue={match?.our_score ?? ""}
            className={inputClass}
          />
        </div>
        <div className={fieldWrapperClass}>
          <label htmlFor="opponent_score" className={labelClass}>
            Goles rival
          </label>
          <input
            id="opponent_score"
            name="opponent_score"
            type="number"
            min={0}
            defaultValue={match?.opponent_score ?? ""}
            className={inputClass}
          />
        </div>
      </div>

      <FormActions cancelHref="/admin/partidos" />
    </form>
  );
}
