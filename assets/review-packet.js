// The browser and the text-only paper use the same question IDs and option order.
const reviewPacket = {
  version: 1,
  entries: ['v5-p28', 'v5-p30', 'v5-p34', 'v5-g14', 'v5-g25', 'v5-c9', 'v5-r17']
};
if (typeof module === 'object' && module.exports) module.exports = reviewPacket;
