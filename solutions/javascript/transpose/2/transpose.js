
export const transpose = (matrix) => {
    const longestStringLength = Math.max(0,...matrix.map((str) => str.length));

    return Array.from({ length: longestStringLength }, (_, index) =>
        matrix.reduceRight((acc, row) => {
            const character = row[index];

            if (character !== undefined) {
                return character + acc;
            }

            return acc.length > 0 ? " " + acc : acc;
        }, "")
    );
};
