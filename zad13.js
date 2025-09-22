function convertHexToRGB(code) {
  const normalized = code.replace(/^#/, '').toUpperCase();
  const red = parseInt(normalized.substring(0, 2), 16);
  const green = parseInt(normalized.substring(2, 4), 16);
  const blue = parseInt(normalized.substring(4, 6), 16);

  return { r: red, g: green, b: blue };
}

