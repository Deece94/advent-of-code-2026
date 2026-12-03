// const input = "roygbvroygbvroygbv";
import { input } from "./input.ts";

const order = ["r", "o", "y", "g", "b", "v"];
let prevIndex: number = 0;
let distance = 0;

// Sort red first then backwards
const sortedInput = input
	.split("")
	.sort((a, b) => {
		const aIndex = a === "r" ? 6 : order.findIndex((w) => w === a);
		const bIndex = b === "r" ? 6 : order.findIndex((w) => w === b);

		return bIndex - aIndex;
	})
	.join("");

console.log(`Sorted Input: ${sortedInput}`);

// iterate through string
for (let i = 0; i < sortedInput.length; i++) {
	// Check next waypoint
	const nextWaypoint = sortedInput.charAt(i);
	const nextIndex = order.findIndex((w) => w === nextWaypoint);

	if (nextIndex === undefined) {
		throw Error(`Unable to find waypoint ${nextWaypoint}`);
	}

	let length: number;
	console.log(`Next Waypoint: ${nextWaypoint}`);
	console.log(`Prev Index: ${prevIndex}`);
	console.log(`Next Index: ${nextIndex}`);

	// Compare against previous waypoint
	if (prevIndex < nextIndex) {
		length = nextIndex - prevIndex;
	}
	// if prev less than or equal current then 6-prevIndex + nextIndex?
	else {
		length = 6 - prevIndex + nextIndex;
	}

	prevIndex = nextIndex;
	// Add to cumulative distance

	distance += length;
	console.log(`Moving ${length} spaces to ${distance}`);
	console.log(``);
}

console.log(`Total distance: ${distance}`);
