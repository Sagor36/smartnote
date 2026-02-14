
export interface Note {
  id: string;
  content: string;
  createdAt: number;
  isPreset?: boolean;
}

export enum ColumnType {
  MARKETING = 'marketing',
  COMMENTS = 'comments'
}
