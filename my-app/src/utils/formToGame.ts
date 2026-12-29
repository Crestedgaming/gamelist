
export type GameForm = {
  title: string;
  platform: string;
  status: string;
  rating: string;
  coverUrl: string;
  notes: string;
};


export const formToGame = (form: GameForm) => {
  const rating = form.rating === "" ? null : Number(form.rating);

  if (rating !== null && (Number.isNaN(rating) || rating < 0 || rating > 5)) {
    throw new Error("Invalid rating");
  }

  return {
    ...form,
    rating,
    coverUrl: form.coverUrl || null,
    notes: form.notes || null,
  };
};

