import type { Pet } from '../data/quiz';

type Traits = Pick<Pet, 'space' | 'time' | 'alone' | 'budget' | 'kids' | 'shed' | 'exp' | 'energy' | 'mess' | 'travel'>;

/**
 * Fit between a pet and the 10 answers (option indexes, in the order of `questions`), 5–95.
 * Needs the person can't meet cost the most. A pet that asks for much less than the person
 * offers also loses a little, otherwise the easiest pets would tie at the top every time.
 */
export function matchScore(p: Traits, answers: number[]): number {
  const [home, time, alone, budget, kids, allergy, exp, energy, mess, travel] = answers;
  // Positive gap = the pet needs more than the person has; negative = it needs less.
  let lost = 0;
  let unused = 0;
  const gap = (needs: number, has: number, tooMuch: number, tooLittle: number) => {
    if (needs > has) lost += tooMuch * (needs - has);
    else unused += tooLittle * (has - needs);
  };

  gap(p.space, home + 1, 25, 4);
  gap(p.time, time + 1, 20, 8);
  gap(3 - alone, p.alone, 18, 5); // hours alone vs how well the pet copes
  gap(p.budget, budget + 1, 15, 3);
  gap(p.exp, exp + 1, 15, 2);
  gap(p.energy, energy + 1, 15, 10);
  gap(p.mess, mess + 1, 12, 0);
  if (kids === 0) lost += [30, 10, 0][p.kids];
  if (allergy === 0) lost += [0, 20, 35][p.shed];
  if (allergy === 1) lost += [0, 10, 18][p.shed];
  lost += [10, 4, 0][travel] * (p.travel - 1);

  // Capped so that a pet whose needs are all met always stays a good match (71% or more).
  return Math.max(5, Math.round((100 - lost - Math.min(unused, 25)) * 0.95));
}
