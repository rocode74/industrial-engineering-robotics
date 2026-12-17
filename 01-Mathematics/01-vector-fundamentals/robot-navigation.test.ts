

import { moveTowards } from "./robot-navigation.ts";



test('Normal: bot move case: (2,3,0)->(10,9,0), at 2m/s in 0.5s', ()=>{
  expect(moveTowards({x: 2, y: 3, z:0}, {x: 10, y: 9, z:0}, 2, 0.5)).toEqual({x: 2.80, y: 3.60, z: 0});
})



test('Overshoot: bot move case: (2,3,0)->(10,9,0), at 2m/s in 5s - (10,9,0)', ()=>{
  expect(moveTowards({x: 2, y: 3, z:0}, {x: 10, y: 9, z:0}, 2, 5)).toEqual({x: 10, y: 9, z:0});
})
