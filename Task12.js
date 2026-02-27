var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Left"] = 2] = "Left";
    Direction[Direction["Right"] = 3] = "Right";
})(Direction || (Direction = {}));
var Status;
(function (Status) {
    Status["PENDING"] = "PENDING";
    Status["SUCCESS"] = "SUCCESS";
    Status["FAILED"] = "FAILED";
})(Status || (Status = {}));
function printStatusOrDirection(value) {
    if (typeof value === "number") {
        console.log("Direction:", Direction[value]);
    }
    else {
        console.log("Status:", value);
    }
}
var dir = Direction.Left;
var stat = Status.SUCCESS;
printStatusOrDirection(dir);
printStatusOrDirection(stat);
console.log("Numeric enum value:", dir);
console.log("String enum value:", stat);
