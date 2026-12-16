

import { add, subtract, scale, magnitude, normalize, distance} from './vector';

test('add (1, 2, 3), (4, 5, 6)', () => {
  expect(add({x: 1, y:2, z: 3}, {x: 4, y:5, z: 6})).toEqual({x: 5, y:7, z: 9});
});


test('subtract (5, 7, 9), (1, 2, 3)', () => {
  expect(subtract({x:5, y:7, z: 9}, {x: 1, y:2, z: 3})).toEqual({x: 4, y:5, z: 6});
});

test('magnitude (3, 4, 0)', () => {
  expect(magnitude({x:3, y:4, z:0})).toBe(5);
});

test('magnitude (1, 2, 2)', () => {
  expect(magnitude({x:1, y:2, z:2})).toBe(3);
});

test('Scale	(1, 2, 3), 2', () => {
  expect(scale({x:1, y:2, z:3}, 2)).toEqual({x: 2, y:4, z: 6});
});

test('Normalise	(3, 4, 0)', () => {
  expect(normalize({x:3, y:4, z: 0})).toEqual(
    {
      x: expect.closeTo(0.6), 
      y: expect.closeTo(0.8), 
      z: expect.closeTo(0)
    }
  );
});

test('Distance	(0, 0, 0), (1, 2, 2)', () => {
  expect(distance({x:3, y:4, z: 0}, {x:1, y:2, z: 2})).toEqual(expect.closeTo(3.46, 2));
});


/*


xpected test cases
Operation	Input	Expected output
Magnitude	(3, 4, 0)	5
Magnitude	(1, 2, 2)	3
Addition	(1, 2, 3), (4, 5, 6)	(5, 7, 9)
Subtraction	(5, 7, 9), (1, 2, 3)	(4, 5, 6)
Scale	(1, 2, 3), 2	(2, 4, 6)
Normalise	(3, 4, 0)	(0.6, 0.8, 0)
Distance	(0, 0, 0), (1, 2, 2)	3


*/