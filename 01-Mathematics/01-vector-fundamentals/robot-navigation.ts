import { add, magnitude, normalize, scale, subtract, type Vector3 } from "./vector.js";

const currentPosition = { x: 2, y: 3, z: 0 };
const targetPosition = { x: 10, y: 9, z: 0 };

const speed = 2; // m/s
const deltaTime = 0.5; // seconds


/*
Problem Constraints:
=> The function should ensure that the robot never overshoots its target, even when 
the remaining distance is smaller than the distance it can travel in one time step.
=> This is our first small building block for an autonomous mobile robot simulation.

> Returns robots displacement

*/
export function moveTowards(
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
  const distInDeltaTime = speed * deltaTime; // step it takes each deltaTime

  // **prevents overshoot** -> the distance that bot can move in deltaTime is already greater than the needed target dist
  if(distance <= distInDeltaTime){
    return target;
  }

  // otherwise move the bot now 
  
  // get the direction vector
  const direction = normalize(displacement);

  // the displacement is
  const disp = scale(direction, distInDeltaTime);
  // add to the current position to get the final position
  return add(currentPosition, disp);
}

console.log('final position:', moveTowards(currentPosition, targetPosition, speed, deltaTime))