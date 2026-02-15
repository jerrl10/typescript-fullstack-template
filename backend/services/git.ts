import { exec } from "child_process";

let hash = "";
let date = "";

export function getHash() { return hash; }
export function getDate() { return date; }

setTimeout(() => {
  try {
    exec(`git show -s --format="%H %ci"`, (err, output) => {
      const split = output.split(" ");
      hash = split[0].slice(0, 7);
      date = split[1] + " " + split[2];
    });
  } catch {
    // Ignore.
  }
});
