let fruits = ["🥕", "🍏", "🍎", "🥭", "🍅", "🍑"];
let target = "🍅";

// 1. Define fruit order
let fruitOrder = ["🍏", "🍎", "🍅", "🍑", "🥕", "🥭"];

// 2. Build lookup map
let orderMap = {};

for (let i = 0; i < fruitOrder.length; i++) {
    orderMap[fruitOrder[i]] = i;
}

// 3. Sort the basket
let sortedFruits = [...fruits].sort(function (a, b) {
    return orderMap[a] - orderMap[b];
});

console.log("Sorted basket:", sortedFruits.join(" "));

// 4. Binary Search logic
let low = 0;
let high = sortedFruits.length - 1;
let foundIndex = -1;

while (low <= high) {

    let mid = Math.floor((low + high) / 2);

    if (sortedFruits[mid] === target) {
        foundIndex = mid;
        break;
    }
    else if (orderMap[sortedFruits[mid]] < orderMap[target]) {
        low = mid + 1;
    }
    else {
        high = mid - 1;
    }
}

// 5. Display result
if (foundIndex !== -1) {
    console.log(`✅ ${target} found at index ${foundIndex} in the sorted basket.`);
} else {
    console.log(`❌ ${target} not found. Index: -1`);
}