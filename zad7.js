function generateWavePattern(text) {
  const waveArray = [];

  for (let pos = 0; pos < text.length; pos++) {
    if (text.charAt(pos) === ' ') continue;

    const modified =
      text.substring(0, pos) +
      text.charAt(pos).toUpperCase() +
      text.substring(pos + 1);

    waveArray.push(modified);
  }

  return waveArray;
}

