
export const animals = [
  "TIGER",
  "HORSE",
  "ZEBRA",
  "RHINO",
  "DEERS",
  "LIONS",
].filter(word => word.length === 5);

export const getRandomWord = () => {
  return animals[Math.floor(Math.random() * animals.length)];
};
