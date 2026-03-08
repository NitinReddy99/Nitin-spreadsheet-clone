export function evaluateFormula(formula: string, cells: any) {
  try {
    const exp = formula.slice(1);

    const replaced = exp.replace(/[A-Z][0-9]+/g, (ref) => {
      return cells[ref] || 0;
    });

    return eval(replaced);
  } catch {
    return "ERR";
  }
}