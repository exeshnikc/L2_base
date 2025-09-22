function formatPrimeDecomposition(value) {
  let output = '';
  let divisor = 2;

  while (divisor <= value) {
    let power = 0;
    while (value % divisor === 0) {
      value /= divisor;
      power++;
    }
    if (power > 0) {
      output += power === 1 ? `(${divisor})` : `(${divisor}**${power})`;
    }
    divisor++;
  }

  return output;
}
