export interface KeySkill {
  name: string;
}

export interface Salary {
  from?: number;
  to?: number;
  currency?: string;
}

export interface Employer {
  name: string;
}

export interface Area {
  name: string;
}

export interface Vacancy {
  id: string;
  name: string;
  employer: Employer;
  area: Area;
  key_skills?: KeySkill[];       // теперь массив объектов KeySkill
  experience?: { name: string };
  schedule?: { name: string };
  salary?: Salary;
  alternate_url?: string;
}

export interface HHResponse {
  items: Vacancy[];
  found: number;
  pages: number;
  page: number;
}
