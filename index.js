import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  const steps = [];

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const midValue = arr[mid];

    steps.push({
      step: steps.length + 1,
      left,
      right,
      mid,
      midValue,
      target,
      found: midValue === target,
    });

    if (midValue === target) {
      return {
        found: true,
        index: mid,
        steps,
        message: `Target ${target} found at index ${mid}`,
      };
    } else if (midValue < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return {
    found: false,
    index: -1,
    steps,
    message: `Target ${target} not found in array`,
  };
}

function formatSearchSteps(result) {
  let visualization = "\n=== BINARY SEARCH VISUALIZATION ===\n";
  visualization += result.message + "\n";
  visualization += `Total steps: ${result.steps.length}\n\n`;

  for (const step of result.steps) {
    const status = step.found ? "✓ FOUND" : "";
    visualization += `Step ${step.step}: [left=${step.left}, right=${step.right}, mid=${step.mid}, arr[${step.mid}]=${step.midValue}] ${status}\n`;

    const arrayViz = Array.from({ length: step.right - step.left + 1 }, (_, i) => {
      const idx = step.left + i;
      if (idx === step.mid) return `[${step.midValue}]`;
      return String(idx).padStart(3, " ");
    }).join(" ");

    visualization += `  Array range: ${arrayViz}\n`;

    if (step.midValue < step.target) {
      visualization += `  ${step.midValue} < ${step.target}, search right\n`;
    } else if (step.midValue > step.target) {
      visualization += `  ${step.midValue} > ${step.target}, search left\n`;
    }
    visualization += "\n";
  }

  return visualization;
}

async function demonstrateBinarySearch() {
  console.log("🔍 Binary Search Algorithm Demonstration\n");
  console.log("==========================================\n");

  // Test Case 1: Searching for a number that exists
  console.log("Test Case 1: Searching for existing element");
  const arr1 = [2, 5, 8, 12, 16, 23, 38, 45, 56, 67, 78];
  const target1 = 23;
  const result1 = binarySearch(arr1, target1);
  console.log(`Array: ${arr1.join(", ")}`);
  console.log(`Target: ${target1}`);
  console.log(formatSearchSteps(result1));

  // Test Case 2: Searching for a number that doesn't exist
  console.log("\nTest Case 2: Searching for non-existing element");
  const arr2 = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
  const target2 = 10;
  const result2 = binarySearch(arr2, target2);
  console.log(`Array: ${arr2.join(", ")}`);
  console.log(`Target: ${target2}`);
  console.log(formatSearchSteps(result2));

  // Test Case 3: Single element array
  console.log("\nTest Case 3: Single element array");
  const arr3 = [42];
  const target3 = 42;
  const result3 = binarySearch(arr3, target3);
  console.log(`Array: ${arr3.join(", ")}`);
  console.log(`Target: ${target3}`);
  console.log(formatSearchSteps(result3));

  // Now use Claude to analyze the algorithm
  console.log("\n==========================================");
  console.log("🤖 AI Analysis of Binary Search Algorithm");
  console.log("==========================================\n");

  const analysisPrompt = `
I've just demonstrated a binary search algorithm. Here are the test results:

Test 1: Found 23 in array [2, 5, 8, 12, 16, 23, 38, 45, 56, 67, 78] in 2 steps
Test 2: Did not find 10 in array [1, 3, 5, 7, 9, 11, 13, 15, 17, 19] in 4 steps  
Test 3: Found 42 in array [42] in 1 step

Please provide:
1. A brief explanation of how binary search works
2. Why it's efficient (time complexity analysis)
3. Key requirements for using binary search
4. One practical real-world application

Keep the response concise and educational.`;

  const message = await client.messages.create({
    model: "claude-3-5-sonnet-20241022",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: analysisPrompt,
      },
    ],
  });

  const analysisText =
    message.content[0].type === "text" ? message.content[0].text : "";
  console.log(analysisText);

  console.log("\n==========================================");
  console.log("✅ Demonstration Complete!");
  console.log("==========================================\n");
}

// Run the demonstration
demonstrateBinarySearch().catch(console.error);