import { list } from "./list.ts";
const frequencyMap: Map<number, number> = new Map();

// const valuesList: number[] = [];

list.forEach((value) => {
	const frequency = frequencyMap.get(value) ?? 0;
	frequencyMap.set(value, frequency + 1);
});

// sort
const valueKeysSorted = Array.from(frequencyMap.keys()).sort((a, b) => {
	const valueA = frequencyMap.get(a) ?? 0;
	const valueB = frequencyMap.get(b) ?? 0;

	return valueA - valueB;
});

// get first 3
console.log(frequencyMap.get(valueKeysSorted[0]));
console.log(frequencyMap.get(valueKeysSorted[1]));
console.log(frequencyMap.get(valueKeysSorted[2]));

// multiply by 3

console.log(
	(valueKeysSorted[0] ?? 1) *
		(valueKeysSorted[1] ?? 1) *
		(valueKeysSorted[2] ?? 1),
);
