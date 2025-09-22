function getNthLongest(strings, position) {
  const sorted = [...strings];

  for (let pass = 0; pass < sorted.length; pass++) {
    for (let idx = 0; idx < sorted.length - 1 - pass; idx++) {
      if (sorted[idx].length < sorted[idx + 1].length) {
        const temp = sorted[idx];
        sorted[idx] = sorted[idx + 1];
        sorted[idx + 1] = temp;
      }
    }
  }

  return sorted[position - 1];
}

