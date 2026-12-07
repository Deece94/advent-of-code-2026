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
const input2dArray = input.map((i) => i.split(""));

console.log(data);

let squares = 0;

const printInput = (input: string[][], points: [number, number][]) => {
	const inputCopy = [...input.map((x) => [...x])];

	for (const p of points) {
		inputCopy[p[0]][p[1]] = "O";
	}

	for (let r = 0; r < inputCopy.length; r++) {
		console.log(inputCopy[r].join(""));
	}
};

for (let rowA = 0; rowA < input2dArray.length; rowA++) {
	const rowValues = input2dArray[rowA];

	for (let colA = 0; colA < rowValues.length; colA++) {
		// starting in top left look for #
		const charInit = input2dArray[rowA][colA];
		if (charInit === "#") {
			// If there is a # then check all squares to the right

			for (let rowB = rowA; rowB < rowValues.length; rowB++) {
				for (let colB = colA + 1; colB < rowValues.length; colB++) {
					const rowDist = rowB - rowA;
					const colDist = colB - colA;

					// Find trees and assume it as the top left corner
					const charTopRight = input2dArray[rowB][colB];
					if (charTopRight === "#") {
						// get the row and col dist

						// find bottom right corner
						const rowC = rowB + colDist;
						const colC = colB - rowDist;
						const charBotRight = input2dArray[rowC]?.[colC];

						// find bottom left corner
						const rowD = rowA + colDist;
						const colD = colA - rowDist;
						const charBotLeft = input2dArray[rowD]?.[colD];

						if (charBotRight === "#" && charBotLeft === "#") {
							console.log(
								`Found square at ${rowA}:${colA} ${rowB}:${colB} ${rowC}:${colC} ${rowD}:${colD}`,
							);

							// printInput(input2dArray, [
							// 	[rowA, colA],
							// 	[rowB, colB],
							// 	[rowC, colC],
							// 	[rowD, colD],
							// ]);

							squares++;
						}
					}
				}
			}
		}
	}
}

console.log(`Squares: ${squares}`);
