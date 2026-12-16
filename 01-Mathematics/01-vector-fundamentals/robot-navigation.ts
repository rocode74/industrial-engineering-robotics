import { magnitude, normalize, scale, subtract, type Vector3 } from "./vector.js";

const currentPosition = { x: 2, y: 3, z: 0 };
const targetPosition = { x: 10, y: 9, z: 0 };

const speed = 2; // m/s
const deltaTime = 0.5; // seconds


/*
Problem Constraints:
=> The function should ensure that the robot never overshoots its target, even when 
the remaining distance is smaller than the distance it can travel in one time step.
=> This is our first small building block for an autonomous mobile robot simulation.

> Return robot new position

*/
function moveTowards(
  current: Vector3,
  target: Vector3,
  speed: number,
  deltaTime: number
): Vector3 {
  
  // first we find the displacement
  const displacement = subtract(target, current);
  
  // now I need the magnitude of displacement so that I can find the velocity
  // const distance = magnitude(displacement);
  const distance = magnitude(displacement)
  const maxJump = speed * deltaTime; // step it takes each deltaTime

  // **prevents overshoot**
  if(distance <= maxJump || distance === 0){
    target;
  }
  
  // now the velocity from speed
  const direction = normalize(displacement);

  // disp = velocity * time
  const finalPos = scale(direction, maxJump);

  return finalPos;
}

console.log('final position:', moveTowards(currentPosition, targetPosition, speed, deltaTime))