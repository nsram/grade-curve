import { GradeQuantizer } from './engine/main.js';

let total;
let classSize;
const referenceCosts = new Map();
function cacheReference(k, fit) {
  referenceCosts.set(k, {sse:fit.normalizedSSE, unresolved:fit.numericZero});
}
function loadClass(scores) {
  const data = GradeQuantizer.load(scores);
  classSize = data.n;
  referenceCosts.clear();
  total = GradeQuantizer.inspect([0, data.d]);
  return data;
}
function solvePolicy(data) {
  const result = GradeQuantizer.solve(data.lower, data.upper);
  cacheReference(data.lower.length, result.reference);
  return result;
}
function compareFits({grades}) {
  for (const k of grades) {
    if (!referenceCosts.has(k)) {
      const result = GradeQuantizer.solve(Array(k).fill(1), Array(k).fill(classSize));
      cacheReference(k, result.reference);
    }
  }
  return {total:total.normalizedSSE, constant:total.structuralZero, unresolved:total.numericZero,
    costs:grades.map(k => referenceCosts.get(k))};
}

const operations = {
  load: data => loadClass(data.scores),
  compare: compareFits,
  solve: solvePolicy,
  inspect: data => GradeQuantizer.inspect(data.cuts)
};

self.onmessage = ({data: {id, operation, payload}}) => {
  try {
    const result = operations[operation](payload);
    self.postMessage({id, result});
  } catch (error) {
    self.postMessage({id, error: error.message || String(error)});
  }
};
