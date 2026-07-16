import { PanicLevel } from "@/types/incident";

export function currentPanicLevel(elapsed: number, panicLevels: PanicLevel[]): PanicLevel {
  let current = panicLevels[0];
  for (const level of panicLevels) {
    if (elapsed >= level.atElapsed) current = level;
  }
  return current;
}
