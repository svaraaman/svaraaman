import { ADJECTIVES, ANIMALS } from "./constant";

export function generatePseudonym(): string {
  const adjective =
    ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];

  const animal =
    ANIMALS[Math.floor(Math.random() * ANIMALS.length)];

  const number = Math.floor(1000 + Math.random() * 9000);

  return `${adjective}-${animal}-${number}`;
}