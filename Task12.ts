enum Direction {
  Up,
  Down,
  Left,
  Right
}

enum Status {
  PENDING = "PENDING",
  SUCCESS = "SUCCESS",
  FAILED = "FAILED"
}

function printStatusOrDirection(value: Direction | Status): void {
  if (typeof value === "number") {
    console.log("Direction:", Direction[value]);
  } else {
    console.log("Status:", value);
  }
}

const dir: Direction = Direction.Left;
const stat: Status = Status.SUCCESS;

printStatusOrDirection(dir);
printStatusOrDirection(stat);

console.log("Numeric enum value:", dir);
console.log("String enum value:", stat);
