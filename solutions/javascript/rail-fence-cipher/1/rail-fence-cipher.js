export const encode = (message, numRails) => {
  if (numRails === 1) return message;

  const cycle = 2 * (numRails - 1);
  let result = "";

  for (let rail = 0; rail < numRails; rail++) {
    let index = rail;

    while (index < message.length) {
      result += message[index];

      const gap1 = 2 * (numRails - 1 - rail);
      const gap2 = 2 * rail;

      if (rail === 0) {
        index += gap1;
      } else if (rail === numRails - 1) {
        index += gap2;
      } else {
        const currentGap = (index - rail) / cycle % 2 === 0
          ? gap1
          : gap2;

        index += currentGap;
      }
    }
  }

  return result;
};


export const decode = (message, numRails) => {
  if (numRails === 1) return message;

  const rails = Array.from({ length: numRails }, () => []);

  for (let rail = 0; rail < numRails; rail++) {
    let index = rail;
    let useFirstGap = true;

    while (index < message.length) {
      rails[rail].push(index);

      const gap1 = 2 * (numRails - 1 - rail);
      const gap2 = 2 * rail;

      if (rail === 0) {
        index += gap1;
      } else if (rail === numRails - 1) {
        index += gap2;
      } else {
        index += useFirstGap ? gap1 : gap2;
        useFirstGap = !useFirstGap;
      }
    }
  }

  const result = Array(message.length);
  let position = 0;

  for (const rail of rails) {
    for (const index of rail) {
      result[index] = message[position++];
    }
  }

  return result.join("");
};
