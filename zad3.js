function determineCentury(yearInput) {
  const numericYear = Number(yearInput);
  const centuryNum = Math.ceil(numericYear / 100);

  let ending;
  switch (true) {
    case centuryNum % 100 !== 11 && centuryNum % 10 === 1:
      ending = 'st';
      break;
    case centuryNum % 100 !== 12 && centuryNum % 10 === 2:
      ending = 'nd';
      break;
    case centuryNum % 100 !== 13 && centuryNum % 10 === 3:
      ending = 'rd';
      break;
    default:
      ending = 'th';
  }

  return `${centuryNum}${ending}`;
}

