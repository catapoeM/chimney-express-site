// A little example of how Chimney Express keeps its rules in plain TypeScript:
// a map is only data, and the rules are small functions with no engine inside.
// Run it with: npx tsx example/game-example.ts

type Present = "sled" | "doll" | "drum" | "book";

interface House {
  name: string;
  wish: Present;
  delivered: boolean;
}

interface GameState {
  sack: Present[];
  houses: House[];
  secondsToBells: number;
  noise: number; // too much noise and a family wakes up
}

const wien: GameState = {
  sack: ["drum", "sled", "book"],
  houses: [
    { name: "Bakery by the Prater", wish: "sled", delivered: false },
    { name: "Blue house on the corner", wish: "book", delivered: false },
    { name: "Little house by the church", wish: "drum", delivered: false },
  ],
  secondsToBells: 90,
  noise: 0,
};

function dropDownChimney(state: GameState, houseName: string, present: Present): string {
  const house = state.houses.find((h) => h.name === houseName);
  if (!house) return `There is no ${houseName} here.`;
  if (house.delivered) return `${house.name} already has its present.`;
  if (!state.sack.includes(present)) return `The sack has no ${present}.`;

  if (present !== house.wish) {
    state.noise += 1;
    return `Wrong present! ${house.name} wished for a ${house.wish}. Shh... noise: ${state.noise}`;
  }

  state.sack.splice(state.sack.indexOf(present), 1);
  house.delivered = true;
  return `The ${present} landed softly in ${house.name}.`;
}

function tick(state: GameState, seconds: number): void {
  state.secondsToBells = Math.max(0, state.secondsToBells - seconds);
}

function result(state: GameState): string {
  if (state.noise >= 3) return "A family woke up! Try again.";
  if (state.houses.every((h) => h.delivered)) return "Every present delivered before the bells! Merry Christmas!";
  if (state.secondsToBells === 0) return "Ding dong... the bells rang too early.";
  return "Keep running across the roofs!";
}

// A short night in Vienna
console.log(dropDownChimney(wien, "Bakery by the Prater", "sled"));
tick(wien, 20);
console.log(dropDownChimney(wien, "Blue house on the corner", "drum"));
console.log(dropDownChimney(wien, "Blue house on the corner", "book"));
tick(wien, 25);
console.log(dropDownChimney(wien, "Little house by the church", "drum"));
console.log(`${wien.secondsToBells}s before the bells. ${result(wien)}`);
