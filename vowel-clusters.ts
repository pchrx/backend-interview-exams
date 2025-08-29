
function countVowelClusters(input: string): number {
    const lowercaseInput = input.toLowerCase();
    const vowels = new Set(['a', 'e', 'i', 'o', 'u']);

    let clusterCount = 0;
    let inVowelCluster = false;

    for (let i = 0; i < lowercaseInput.length; i++) {
        const char = lowercaseInput[i];
        const isVowel = vowels.has(char);

        if (isVowel && !inVowelCluster) {
            clusterCount++;
            inVowelCluster = true;
        } else if (!isVowel) {
            inVowelCluster = false;
        }
    }

    return clusterCount;
}

function countVowelClustersRegex(input: string): number {
    const vowelClusterRegex = /[aeiou]+/gi;
    const matches = input.match(vowelClusterRegex);
    return matches ? matches.length : 0;
}

function runTests(): void {
    const testCases = [
        { input: "beautiful", expected: 3 },
        { input: "hello", expected: 2 },
        { input: "aeiou", expected: 1 },
        { input: "bcdfg", expected: 0 },
        { input: "a", expected: 1 },
        { input: "e", expected: 1 },
        { input: "b", expected: 0 },
        { input: "ae", expected: 1 },
        { input: "ab", expected: 1 },
        { input: "ba", expected: 1 },
        { input: "beautiful", expected: 3 },
        { input: "queue", expected: 2 },
        { input: "education", expected: 4 }
    ];

    console.log("Testing vowel cluster counting:");
    console.log("================================");

    testCases.forEach(({ input, expected }) => {
        const result1 = countVowelClusters(input);
        const result2 = countVowelClustersRegex(input);

        console.log(`Input: "${input}"`);
        console.log(`Expected: ${expected}`);
        console.log(`Method 1 (loop): ${result1} ${result1 === expected ? '✓' : '✗'}`);
        console.log(`Method 2 (regex): ${result2} ${result2 === expected ? '✓' : '✗'}`);
        console.log("---");
    });
}

if (require.main === module) {
    const input = "beautiful";
    const result = countVowelClusters(input);
    console.log(`Input: ${input}`);
    console.log(`Output: ${result}`);

    console.log("\nRunning all tests:");
    runTests();
}

export { countVowelClusters, countVowelClustersRegex };
