import type { HHResponse } from '../types';

interface Params {
  text?: string;
  area?: string;
  skill_set?: string[];
  page?: number;
  per_page?: number;
}


export async function getData(params: Params = {}): Promise<HHResponse> {
  const query = new URLSearchParams();

  // текстовый поиск + навыки
  if (params.text || params.skill_set) {
    const textQuery = [params.text, ...(params.skill_set || [])].join(" ");
    query.append("text", textQuery);
  }

  if (params.area && params.area !== "all") {
    query.append("area", params.area);
  }

  query.append("page", String(params.page || 0));
  query.append("per_page", String(params.per_page || 10));

  const res = await fetch(`https://api.hh.ru/vacancies?${query.toString()}`);

  if (!res.ok) throw new Error("Ошибка сети: " + res.status);

  return res.json();
}

