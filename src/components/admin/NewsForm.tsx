"use client";

import { useState } from "react";
import ImageUploadField from "@/components/admin/ImageUploadField";
import FormActions from "@/components/admin/FormActions";
import { inputClass, labelClass, fieldWrapperClass } from "@/components/admin/form-styles";
import type { News } from "@/lib/supabase/types";

const TABS = [
  { key: "es", label: "Español" },
  { key: "en", label: "English" },
] as const;

export default function NewsForm({
  action,
  news,
}: {
  action: (formData: FormData) => Promise<void>;
  news?: News | null;
}) {
  const [tab, setTab] = useState<"es" | "en">("es");

  return (
    <form action={action} className="flex max-w-2xl flex-col gap-4">
      <div className={fieldWrapperClass}>
        <label htmlFor="category" className={labelClass}>
          Categoría
        </label>
        <input
          id="category"
          name="category"
          defaultValue={news?.category ?? ""}
          placeholder="Resultados, Club, Cantera…"
          className={inputClass}
        />
      </div>

      <div className={fieldWrapperClass}>
        <label htmlFor="slug" className={labelClass}>
          Slug (URL)
        </label>
        <input
          id="slug"
          name="slug"
          defaultValue={news?.slug ?? ""}
          placeholder="se genera automáticamente del título si se deja vacío"
          className={inputClass}
        />
      </div>

      <ImageUploadField
        name="cover_image_url"
        label="Imagen de portada"
        folder="news"
        defaultValue={news?.cover_image_url}
      />

      <div className="mt-2 flex gap-1 border-b border-neutral-200">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`min-h-[44px] border-b-2 px-3 text-sm font-medium ${
              tab === t.key
                ? "border-club-navy text-club-navy"
                : "border-transparent text-neutral-500 hover:text-club-navy"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className={tab === "es" ? "flex flex-col gap-4" : "hidden"}>
        <div className={fieldWrapperClass}>
          <label htmlFor="title" className={labelClass}>
            Título
          </label>
          <input
            id="title"
            name="title"
            required
            defaultValue={news?.title ?? ""}
            className={inputClass}
          />
        </div>
        <div className={fieldWrapperClass}>
          <label htmlFor="excerpt" className={labelClass}>
            Resumen corto
          </label>
          <textarea
            id="excerpt"
            name="excerpt"
            rows={2}
            defaultValue={news?.excerpt ?? ""}
            className={inputClass}
          />
        </div>
        <div className={fieldWrapperClass}>
          <label htmlFor="content" className={labelClass}>
            Contenido
          </label>
          <textarea
            id="content"
            name="content"
            required
            rows={10}
            defaultValue={news?.content ?? ""}
            className={inputClass}
          />
        </div>
      </div>

      <div className={tab === "en" ? "flex flex-col gap-4" : "hidden"}>
        <div className={fieldWrapperClass}>
          <label htmlFor="title_en" className={labelClass}>
            Title (English)
          </label>
          <input
            id="title_en"
            name="title_en"
            defaultValue={news?.title_en ?? ""}
            className={inputClass}
          />
        </div>
        <div className={fieldWrapperClass}>
          <label htmlFor="excerpt_en" className={labelClass}>
            Excerpt (English)
          </label>
          <textarea
            id="excerpt_en"
            name="excerpt_en"
            rows={2}
            defaultValue={news?.excerpt_en ?? ""}
            className={inputClass}
          />
        </div>
        <div className={fieldWrapperClass}>
          <label htmlFor="content_en" className={labelClass}>
            Content (English)
          </label>
          <textarea
            id="content_en"
            name="content_en"
            rows={10}
            defaultValue={news?.content_en ?? ""}
            className={inputClass}
          />
        </div>
        <p className="text-xs text-neutral-500">
          Si se deja vacío, la web pública mostrará el contenido en español como alternativa.
        </p>
      </div>

      <label className="mt-2 flex min-h-[44px] items-center gap-2 text-sm font-medium text-neutral-700">
        <input
          type="checkbox"
          name="published"
          defaultChecked={news?.published ?? false}
          className="h-5 w-5 rounded border-neutral-300 text-club-navy focus:ring-club-navy"
        />
        Publicada
      </label>

      <FormActions cancelHref="/admin/noticias" />
    </form>
  );
}
