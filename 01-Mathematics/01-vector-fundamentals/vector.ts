
export interface Vector3 {
  x: number;
  y: number;
  z: number;
}
const EPSILON = 1e-6; // lets make it 10^(-6) precison 
function magnitude(v: Vector3): number {
  return Math.hypot(v.x, v.y, v.z);
}

function add(a: Vector3, b: Vector3): Vector3 {
  return {
    x: a.x + b.x,
    y: a.y + b.y,
    z: a.z + b.z,
  }
}
// a.subtract(b)
function subtract(a: Vector3, b: Vector3): Vector3 {
  return {
    x: a.x - b.x,
    y: a.y - b.y,
    z: a.z - b.z,
  }
}
// scaling - multiplying keeping the direction same 
function scale(v: Vector3, scalar: number): Vector3 { 
  return {
    x: scalar*v.x,
    y: scalar*v.y,
    z: scalar*v.z,
  }
}

function normalize(v: Vector3): Vector3 {
  // TODO: Handle zero vector
  const magV: number = magnitude(v);
  // epsilon since js can return 0.00001 !== 0 -> 0 comparison issue truthy issue 
  if(magV < EPSILON) return {x: 0, y: 0, z: 0}; // so that the algo does not crash 
  
  // why this -- because floating point division way slower that multiplication 
  // so replacing three slow div with 1 slow div and 3 fast multiplication
  const invMag = 1/magV;

  return {
    x: v.x * invMag,
    y: v.y * invMag,
    z: v.z * invMag,
  }
}
// distance of a to b
function distance(a: Vector3, b: Vector3): number {
  // TODO: Reuse existing functions
  const displacementVector = subtract(b, a);
  return magnitude(displacementVector);
}


export {
  add,
  subtract,
  magnitude,
  scale,
  normalize,
  distance,
}