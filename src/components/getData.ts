import { HHResponse, Vacancy } from '../types';

async function getData(): Promise<Vacancy[]> {
  try {
    const response = await fetch(
      'https://api.hh.ru/vacancies?industry=7&professional_role=96'
    );

    if (!response.ok) {
      throw new Error('Ошибка сети: ' + response.status);
    }

    const data: HHResponse = await response.json();

    return data.items; // массив вакансий
  } catch (error) {
    console.error('Ошибка при получении вакансий:', error);
    return []; // возвращаем пустой массив при ошибке
  }
}

export default getData;
