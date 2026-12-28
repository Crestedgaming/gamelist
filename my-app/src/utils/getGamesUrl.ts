import { API_URL } from '../api';
import type { FilterStatus } from '../types';

export const getGamesUrl = (status: FilterStatus) =>
  status === "all"
    ? `${API_URL}/games`
    : `${API_URL}/games?status=${status}`;