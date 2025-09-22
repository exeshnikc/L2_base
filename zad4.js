function locateGap(sequence) {
  const total = sequence.length;
  const increment = (sequence[total - 1] - sequence[0]) / total;

  for (let index = 1; index < total; index++) {
    const expected = sequence[index - 1] + increment;
    if (sequence[index] !== expected) {
      return expected;
    }
  }
}

