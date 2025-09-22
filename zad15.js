function countClockEvents(startTime, endTime) {
  const begin = new Date(startTime);
  const finish = new Date(endTime);
  let total = 0;

  while (begin < finish) {
    const hour = begin.getHours() % 12;
    const minute = begin.getMinutes();
    const second = begin.getSeconds();

    const isTopOfHour = minute === 0 && second >= 0 && second < (hour === 0 ? 12 : hour);
    const isHalfPast = minute === 30 && second === 0;

    if (isTopOfHour || isHalfPast) {
      total++;
    }

    begin.setSeconds(begin.getSeconds() + 1);
  }

  return total;
}

