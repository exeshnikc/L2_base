function parseIPv4Address(address, subnetMask) {
  const addrSegments = address.split('.').map(octet => parseInt(octet, 10));
  const maskSegments = subnetMask.split('.').map(octet => parseInt(octet, 10));
  const netSegments = [];
  const hostSegments = [];

  for (let idx = 0; idx < 4; idx++) {
    const networkPart = addrSegments[idx] & maskSegments[idx];
    const hostPart = addrSegments[idx] & (~maskSegments[idx] & 0xFF);
    netSegments.push(networkPart);
    hostSegments.push(hostPart);
  }

  return [netSegments.join('.'), hostSegments.join('.')];
}

