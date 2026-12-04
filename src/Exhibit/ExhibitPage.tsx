import { exhibits } from "../Exhibit/data";
import { ExhibitHeader } from "../Exhibit/ExhibitHeader";
import { ExhibitDetails } from "../Exhibit/ExhibitDetails";
import type { ExhibitPageProps } from "../Exhibit/types";

export function ExhibitPage({ exhibitId }: ExhibitPageProps) {
  const exhibit = exhibits.find((item) => item.id === exhibitId);

  if (!exhibit) {
    return <h2 style={{ color: "red" }}>Экспонат не найден</h2>;
  }
  return (
    <article>
      <ExhibitHeader
        title={exhibit.title}
        author={exhibit.author}
        year={exhibit.year}
      />
      <ExhibitDetails
        description={exhibit.description}
        material={exhibit.material}
        location={exhibit.location}
      />
    </article>
  );
}
