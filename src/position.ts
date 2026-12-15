/** Where the learner is: whether they have seen the welcome screens, and the exact step reached. */
import { loadJson, saveJson } from "./storage";

const WELCOMED_KEY = "course-welcomed";
const POSITION_KEY = "course-position";

export interface Position {
  lessonId: string;
  step: number;
}

interface PositionState {
  last?: Position;
  byModule: Record<string, Position>;
}

export function hasSeenWelcome(): boolean {
  return loadJson<boolean>(WELCOMED_KEY, false);
}

export function markWelcomeSeen() {
  saveJson(WELCOMED_KEY, true);
}

function load(): PositionState {
  const state = loadJson<PositionState>(POSITION_KEY, { byModule: {} });
  return { last: state.last, byModule: state.byModule ?? {} };
}

export function savePosition(moduleId: string, position: Position) {
  const state = load();
  state.last = position;
  state.byModule[moduleId] = position;
  saveJson(POSITION_KEY, state);
}

export function lastPosition(): Position | undefined {
  return load().last;
}

export function modulePosition(moduleId: string): Position | undefined {
  return load().byModule[moduleId];
}
