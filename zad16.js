Array.prototype.toSquares = function() {
  return this.map(x => x ** 2);
};

Array.prototype.toCubes = function() {
  return this.map(x => x ** 3);
};

Array.prototype.getAverage = function() {
  return this.length === 0
    ? NaN
    : this.reduce((sum, val) => sum + val, 0) / this.length;
};

Array.prototype.getTotal = function() {
  return this.reduce((sum, val) => sum + val, 0);
};

Array.prototype.extractEven = function() {
  return this.filter(x => x % 2 === 0);
};

Array.prototype.extractOdd = function() {
  return this.filter(x => x % 2 !== 0);
};

