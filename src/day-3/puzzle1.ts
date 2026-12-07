import fs from "node:fs";

let data: string;
// convert txt to 2d array
try {
	data = fs.readFileSync("./input.txt", "utf8");
} catch (err) {
	data = "";
	console.error(err);
}

const input = data.split(/\r?\n/);

console.log(data);

let squares = 0;

for (let rowA = 0; rowA < input.length; rowA++) {
	const rowValues = input[rowA];

	for (let colA = 0; colA < rowValues.length; colA++) {
		// starting in top left look for #
		const charInit = input[rowA][colA];
		if (charInit === "#") {
			// If there is a # in the same row, col and corner then square yes

			for (let rowB = rowA + 1; rowB < rowValues.length; rowB++) {
				// Is there a tree in the same column
				const charCol = input[rowB][colA];
				if (charCol === "#") {
					// Get the distance and see if there are trees in the same row and corner
					const dist = rowB - rowA;
					const colB = colA + dist;

					const charRow = input[rowA][colB];
					const charCor = input[rowB][colB];
					if (charRow === "#" && charCol === "#" && charCor === "#") {
						console.log(
							`Square found at: ${rowA}:${colA}, ${rowA}:${colB}, ${rowB}:${colA}, ${rowB}:${colB},`,
						);

						squares++;
					}
				}
			}
		}
	}
}

console.log(`Squares: ${squares}`);
