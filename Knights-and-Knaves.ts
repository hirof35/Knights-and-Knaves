type Person = "A" | "B" | "C";

// true = 正直者, false = 嘘つき
type Assignment = Record<Person, boolean>;

const PEOPLE: readonly Person[] = ["A", "B", "C"];

/**
 * 2のn乗通りの真偽値の割り当てをすべて生成する
 */
function generateAssignments(people: readonly Person[]): Assignment[] {
  const total = 1 << people.length; // 2^3 = 8通り
  const results: Assignment[] = [];

  for (let mask = 0; mask < total; mask++) {
    const assignment = {} as Assignment;
    people.forEach((person, index) => {
      // ビットが1なら正直者(true)、0なら嘘つき(false)
      assignment[person] = ((mask >> index) & 1) === 1;
    });
    results.push(assignment);
  }

  return results;
}

/**
 * 各人の発言内容と、その人が正直者かどうかが矛盾しないか検証する
 * 正直者(true)なら発言は真(true)、嘘つき(false)なら発言は偽(false)である必要がある
 */
function isValidAssignment(s: Assignment): boolean {
  const statementA = !s.B;             // A: 「Bは嘘つきだ」
  const statementB = s.A === s.C;      // B: 「AとCは同じタイプだ」
  const statementC = !s.A;             // C: 「Aは嘘つきだ」

  const consistentA = s.A === statementA;
  const consistentB = s.B === statementB;
  const consistentC = s.C === statementC;

  return consistentA && consistentB && consistentC;
}

function solvePuzzle(): Assignment[] {
  return generateAssignments(PEOPLE).filter(isValidAssignment);
}

// 実行
const solutions = solvePuzzle();

console.log("解の数:", solutions.length);
for (const sol of solutions) {
  console.log({
    A: sol.A ? "正直者" : "嘘つき",
    B: sol.B ? "正直者" : "嘘つき",
    C: sol.C ? "正直者" : "嘘つき",
  });
}
