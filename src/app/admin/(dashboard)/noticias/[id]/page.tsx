import { notFound } from "next/navigation";
import NewsForm from "@/components/admin/NewsForm";
import { getNewsByIdAdmin } from "@/lib/supabase/admin-queries";
import { updateNews } from "../actions";

export default async function EditarNoticiaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const news = await getNewsByIdAdmin(id);

  if (!news) {
    notFound();
  }

  const action = updateNews.bind(null, id);

  return (
    <div>
      <h1 className="text-2xl font-bold text-club-navy">Editar noticia</h1>
      <div className="mt-6">
        <NewsForm action={action} news={news} />
      </div>
    </div>
  );
}
