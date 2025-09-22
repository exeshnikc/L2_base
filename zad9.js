function splitIntoPairs(text) {
  if (text.length % 2 !== 0) {
    text += '_';
  }

  const pairs = [];
  for (let index = 0; index < text.length; index += 2) {
    const chunk = text.charAt(index) + text.charAt(index + 1);
    pairs.push(chunk);
  }

  return pairs;
}

