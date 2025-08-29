function generatePermutations(input: string): string[] {
    const result: string[] = [];

    if (input.length <= 1) {
        return [input];
    }

    for (let i = 0; i < input.length; i++) {
        const currentChar = input[i];
        const remainingChars = input.slice(0, i) + input.slice(i + 1);
        const remainingPermutations = generatePermutations(remainingChars);

        for (const permutation of remainingPermutations) {
            result.push(currentChar + permutation);
        }
    }

    return result;
}

function runTests(): void {
    const testCases = [
        { input: "ABC", expected: ["ABC", "ACB", "BAC", "BCA", "CAB", "CBA"] },
        { input: "AB", expected: ["AB", "BA"] },
        { input: "A", expected: ["A"] },
        { input: "123", expected: ["123", "132", "213", "231", "312", "321"] }
    ];

    console.log("Testing string permutations:");
    console.log("============================");

    testCases.forEach(({ input, expected }) => {
        const result = generatePermutations(input);
        const sortedExpected = expected.sort();
        const sortedResult = result.sort();

        console.log(`Input: "${input}"`);
        console.log(`Expected: [${expected.join(', ')}]`);
        console.log(`Result: [${result.join(', ')}] ${JSON.stringify(sortedResult) === JSON.stringify(sortedExpected) ? '✓' : '✗'}`);
        console.log("---");
    });
}

if (require.main === module) {
    const input = "ABC";
    const result = generatePermutations(input);
    console.log(`Input: ${input}`);
    console.log(`Output: ${result.join(' ')}`);

    console.log("\nRunning all tests:");
    runTests();
}

export { generatePermutations };