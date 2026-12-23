export interface TeamMember {
  name: string;
  /** Their role in organising SGC / in the Slovenia Games Association. */
  role: string;
  /** Path under /public, e.g. '/TeamPhotos/jane.jpg'. */
  photo: string;
  /** Optional short bio. */
  bio?: string;
  /** Optional LinkedIn (or other) profile link. */
  linkedin?: string;
}

// Members of the Slovenia Games Association who organise SGC 2027.
//
// To add a member: drop a square photo in public/TeamPhotos/ and add an entry
// below. `bio` and `linkedin` are optional.
//
// `role` is hidden on the page while it is empty.
export const team: TeamMember[] = [
  { name: 'Jan Hanzel', role: '', photo: '/TeamPhotos/jan-hanzel.jpg' },
  { name: 'Rok Kos', role: '', photo: '/TeamPhotos/rok-kos.jpg' },
  { name: 'Julija Kos', role: '', photo: '/TeamPhotos/julija-kos.jpg' },
  { name: 'Ciril Bohak', role: '', photo: '/TeamPhotos/ciril-bohak.jpg' },
  { name: 'Jan Gortnar', role: '', photo: '/TeamPhotos/jan-gortnar.jpg' },
  { name: 'Sara Lukanc', role: '', photo: '/TeamPhotos/sara-lukanc.jpg' },
  { name: 'Aljaž Šešo', role: '', photo: '/TeamPhotos/aljaz-seso.jpg' },
  { name: 'Adrian Lorencic', role: '', photo: '/TeamPhotos/adrian-lorencic.jpg' },
];
