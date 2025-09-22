function checkBingo(entries, threshold) {
  let matches = 0;

  for (const [text, targetCode] of entries) {
    for (const char of text) {
      if (char.charCodeAt(0) === targetCode) {
        matches++;
        break;
      }
    }
  }

  return matches >= threshold ? 'Winner!' : 'Loser!';
}

