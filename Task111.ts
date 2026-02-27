// Type alias
type PointType = {
  x: number;
  y: number;
};


interface PointInterface {
  x: number;
  y: number;
}


function printPoint(point: PointType | PointInterface): void {
  console.log(`x = ${point.x}, y = ${point.y}`);
}


const p1: PointType = { x: 10, y: 20 };
const p2: PointInterface = { x: 5, y: 15 };

printPoint(p1);
printPoint(p2);

