function checkDoubleCubeSum(target) {
  const cubePairs = [];
  const limit = Math.floor(Math.cbrt(target));

  for (let x = 1; x <= limit; x++) {
    const xCube = x * x * x;
    for (let y = x + 1; y <= limit; y++) {
      const yCube = y * y * y;
      if (xCube + yCube === target) {
        cubePairs.push([x, y]);
      }
    }
  }

  for (let m = 0; m < cubePairs.length - 1; m++) {
    for (let n = m + 1; n < cubePairs.length; n++) {
      const combined = [...cubePairs[m], ...cubePairs[n]];
      const unique = new Set(combined);
      if (unique.size === 4) {
        return true;
      }
    }
  }

  return false;
}

