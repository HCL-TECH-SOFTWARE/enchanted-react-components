/* ======================================================================== *
 * Copyright 2026 HCL America Inc.                                          *
 * Licensed under the Apache License, Version 2.0 (the "License");          *
 * you may not use this file except in compliance with the License.         *
 * You may obtain a copy of the License at                                  *
 *                                                                          *
 * http://www.apache.org/licenses/LICENSE-2.0                               *
 *                                                                          *
 * Unless required by applicable law or agreed to in writing, software      *
 * distributed under the License is distributed on an "AS IS" BASIS,        *
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. *
 * See the License for the specific language governing permissions and      *
 * limitations under the License.                                           *
 * ======================================================================== */

// Illustrative sample data for the Table pattern stories, not real people.

export interface Person {
  id: string;
  name: string;
  initials: string;
  email: string;
  role: string;
  status: string;
  active: boolean;
  orders: number;
}

const SEED_PEOPLE: Person[] = [
  {
    id: '1',
    name: 'Dave Jones',
    initials: 'DJ',
    email: 'dave.jones@example.com',
    role: 'Administrator',
    status: 'In progress',
    active: true,
    orders: 1250,
  },
  {
    id: '2',
    name: 'Ana Lima',
    initials: 'AL',
    email: 'ana.lima@example.com',
    role: 'Editor',
    status: 'In progress',
    active: true,
    orders: 982,
  },
  {
    id: '3',
    name: 'Kenji Sato',
    initials: 'KS',
    email: 'kenji.sato@example.com',
    role: 'Viewer',
    status: 'In progress',
    active: true,
    orders: 74,
  },
  {
    id: '4',
    name: 'Mia Weber',
    initials: 'MW',
    email: 'mia.weber@example.com',
    role: 'Editor',
    status: 'In progress',
    active: true,
    orders: 3410,
  },
  {
    id: '5',
    name: 'Omar Haddad',
    initials: 'OH',
    email: 'omar.haddad@example.com',
    role: 'Viewer',
    status: 'In progress',
    active: true,
    orders: 0,
  },
  {
    id: '6',
    name: 'Sofia Rossi',
    initials: 'SR',
    email: 'sofia.rossi@example.com',
    role: 'Editor',
    status: 'In progress',
    active: false,
    orders: 512,
  },
  {
    id: '7',
    name: 'Liam Novak',
    initials: 'LN',
    email: 'liam.novak@example.com',
    role: 'Viewer',
    status: 'In progress',
    active: true,
    orders: 18,
  },
  {
    id: '8',
    name: 'Yuki Tanaka',
    initials: 'YT',
    email: 'yuki.tanaka@example.com',
    role: 'Administrator',
    status: 'In progress',
    active: true,
    orders: 2204,
  },
  {
    id: '9',
    name: 'Noah Evans',
    initials: 'NE',
    email: 'noah.evans@example.com',
    role: 'Viewer',
    status: 'In progress',
    active: false,
    orders: 96,
  },
  {
    id: '10',
    name: 'Zara Khan',
    initials: 'ZK',
    email: 'zara.khan@example.com',
    role: 'Editor',
    status: 'In progress',
    active: true,
    orders: 740,
  },
  {
    id: '11',
    name: 'Hugo Martin',
    initials: 'HM',
    email: 'hugo.martin@example.com',
    role: 'Viewer',
    status: 'In progress',
    active: true,
    orders: 5,
  },
  {
    id: '12',
    name: 'Elena Petrova',
    initials: 'EP',
    email: 'elena.petrova@example.com',
    role: 'Editor',
    status: 'In progress',
    active: true,
    orders: 1630,
  },
];

const FIRST_NAMES = [
  'Aiko',
  'Bruno',
  'Clara',
  'Diego',
  'Emma',
  'Farid',
  'Greta',
  'Hiro',
  'Ines',
  'Jonas',
  'Katya',
  'Leon',
  'Maya',
  'Nils',
  'Olivia',
  'Pavel',
  'Quinn',
  'Rosa',
  'Samir',
  'Tara',
];
const LAST_NAMES = [
  'Almeida',
  'Becker',
  'Chen',
  'Dubois',
  'Eriksen',
  'Fischer',
  'Garcia',
  'Horvat',
  'Ito',
  'Jensen',
];
const ROLES = ['Administrator', 'Editor', 'Viewer', 'Editor', 'Viewer'];

const TOTAL_PEOPLE = 200;

/** Small deterministic pseudo-random generator (LCG) so the sample data is identical on every run. */
const createRandom = (seed: number) => {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
};

const generatePeople = (count: number): Person[] => {
  const random = createRandom(42);
  const usedNames = new Set(SEED_PEOPLE.map((person) => person.name));
  const people: Person[] = [...SEED_PEOPLE];
  // First names cycle fastest and last names advance once per cycle, so every name pair is unique.
  for (let index = 0; people.length < count; index += 1) {
    const first = FIRST_NAMES[index % FIRST_NAMES.length] as string;
    const last = LAST_NAMES[Math.floor(index / FIRST_NAMES.length) % LAST_NAMES.length] as string;
    const name = `${first} ${last}`;
    if (!usedNames.has(name)) {
      usedNames.add(name);
      people.push({
        id: String(people.length + 1),
        name,
        initials: `${first[0]}${last[0]}`,
        email: `${first}.${last}@example.com`.toLowerCase(),
        role: ROLES[Math.floor(random() * ROLES.length)] as string,
        status: 'In progress',
        active: random() > 0.2,
        orders: Math.floor(random() * random() * 4000),
      });
    }
  }
  return people;
};

export const PEOPLE: Person[] = generatePeople(TOTAL_PEOPLE);
