function checkCircularOrder(sequence) {
  if (sequence.length <= 1) return true;

  let breaks = 0;
  for (let idx = 0; idx < sequence.length - 1; idx++) {
    if (sequence[idx] > sequence[idx + 1]) {
      breaks++;
    }
  }

  if (breaks === 0) {
    return true;
  }

  if (breaks === 1) {
    return sequence.at(-1) <= sequence[0];
  }

  return false;
}

