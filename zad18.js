function formatPhoneNumber(digits) {
  let formatted = '';

  for (let index = 0; index < digits.length; index++) {
    if (index === 0) formatted += '(';
    if (index === 3) formatted += ') ';
    if (index === 6) formatted += '-';
    formatted += digits[index];
  }

  return formatted;
}

