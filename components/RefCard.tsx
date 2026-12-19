import type { Rujukan } from "@/data/rujukan";
import { KATEGORI } from "@/data/rujukan";
import { IconLink } from "./Icons";

export default function RefCard({ r, showCat = false }: { r: Rujukan; showCat?: boolean }) {
  const cat = KATEGORI.find((k) => k.id === r.kategori);
  return (
    <article className="ref">
      <div className="ref-meta">
        <span className="tag">{r.siri}</span>
        {showCat && cat && <span className="tag tag-gold">{cat.nama}</span>}
      </div>
      <h3>{r.tajuk}</h3>
      <p className="q">
        <b>Persoalan: </b>
        {r.soalan}
      </p>
      <div className="ref-foot">
        <span>{r.sumber}</span>
        <a href={r.url} target="_blank" rel="noopener noreferrer">
          Baca jawapan rasmi <IconLink />
        </a>
      </div>
    </article>
  );
}
