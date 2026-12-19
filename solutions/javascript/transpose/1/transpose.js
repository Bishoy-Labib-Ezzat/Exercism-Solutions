
const getLength = function (matrix) {
    let length = 0;

    for (let i = 0; i < matrix.length; i++) {
        if (length < matrix[i].length) {
            length = matrix[i].length;
        }
    }

    return length;
};

export const transpose = (matrix) => {
    const length = getLength(matrix);
    const newMatrix = [];

    for (let i = 0; i < length; i++) {
        let row = "";

        for (let j = 0; j < matrix.length; j++) {
            if (matrix[j][i] !== undefined) {
                row += matrix[j][i];
            } else {
                const hasCharacterAfter = matrix
                    .slice(j + 1)
                    .some((r) => r[i] !== undefined);

                if (hasCharacterAfter) {
                    row += " ";
                }
            }
        }

        newMatrix.push(row);
    }

    return newMatrix;
};
