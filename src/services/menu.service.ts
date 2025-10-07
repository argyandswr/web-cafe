import { environment } from "../constants/environtment";
import { fetchAPI } from "../utils/fetch";


export const getMenus = async (category? : string) => {
  let url = `${environment.API_URL}/menu?page=1&pageSize=25`; 

  if (category) {
    url += `&category=${category}`;
  }

  const result = await fetchAPI(url, {
    method: 'GET',
  }); 
  return result; 
}

export const searchMenus = async (search? : string) => {
  let url = `${environment.API_URL}/menu?page=1&pageSize=25`; 

  if (search) {
    url += `&search=${search}`;
  }

  const result = await fetchAPI(url, {
    method: 'GET',
  }); 
  return result; 
}