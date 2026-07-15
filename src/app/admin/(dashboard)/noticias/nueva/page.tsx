import NewsForm from "@/components/admin/NewsForm";
import { createNews } from "../actions";

export default function NuevaNoticiaPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-club-navy">Nueva noticia</h1>
      <div className="mt-6">
        <NewsForm action={createNews} />
      </div>
    </div>
  );
}
