function decomposeNumber(value) {
  const digits = String(value).split('');
  const components = [];

  for (let index = 0; index < digits.length; index++) {
    const current = digits[index];
    if (current !== '0') {
      const trailingZeros = digits.length - index - 1;
      const element = current + '0'.repeat(trailingZeros);
      components.push(element);
    }
  }

  return components.join(' + ');
}

