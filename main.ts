// Runner for this breakfast entry.
//
// The actual recipe lives in a plain text file beside this script.
// All this program does is locate that file, load it, and send what
// it finds straight to standard output without altering a byte.

const recipeLocation = new URL("./entry.txt", import.meta.url);

async function emitRecipe(): Promise<void> {
  let rawBytes: Uint8Array;

  try {
    rawBytes = await Deno.readFile(recipeLocation);
  } catch {
    console.error(
      `Could not read entry.txt (expected at ${recipeLocation.pathname}) — check the file exists beside main.ts and try again.`,
    );
    Deno.exit(1);
  }

  // Write the stored bytes as-is so formatting survives intact.
  await Deno.stdout.write(rawBytes);
}

if (import.meta.main) {
  await emitRecipe();
}
