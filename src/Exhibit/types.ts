export type Exhibit = {
  id: number;
  title: string;
  author: string;
  year: number;
  description: string;
  material?: string;
  location?: string;
};

export type ExhibitHeaderProps = {
  title: string;
  author: string;
  year: number;
};

export type ExhibitDetailsProps = {
  description: string;
  material?: string;
  location?: string;
};

export type ExhibitPageProps = {
  exhibitId: number;
};