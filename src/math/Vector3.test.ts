import { Vector3 } from './Vector3';

describe('Vector3', () => {
  test('constructor', () => {
    const v = new Vector3(1, 2, 3);
    expect(v.x).toBe(1);
    expect(v.y).toBe(2);
    expect(v.z).toBe(3);
  });

  test('add', () => {
    const v1 = new Vector3(1, 2, 3);
    const v2 = new Vector3(4, 5, 6);
    const result = v1.add(v2);
    expect(result.x).toBe(5);
    expect(result.y).toBe(7);
    expect(result.z).toBe(9);
    // Immutability
    expect(v1.x).toBe(1);
  });

  test('subtract', () => {
    const v1 = new Vector3(1, 2, 3);
    const v2 = new Vector3(4, 5, 6);
    const result = v1.subtract(v2);
    expect(result.x).toBe(-3);
    expect(result.y).toBe(-3);
    expect(result.z).toBe(-3);
  });

  test('multiply', () => {
    const v = new Vector3(1, 2, 3);
    const result = v.multiply(2);
    expect(result.x).toBe(2);
    expect(result.y).toBe(4);
    expect(result.z).toBe(6);
  });

  test('divide', () => {
    const v = new Vector3(2, 4, 6);
    const result = v.divide(2);
    expect(result.x).toBe(1);
    expect(result.y).toBe(2);
    expect(result.z).toBe(3);
  });

  test('dot', () => {
    const v1 = new Vector3(1, 2, 3);
    const v2 = new Vector3(4, 5, 6);
    // 1*4 + 2*5 + 3*6 = 4 + 10 + 18 = 32
    expect(v1.dot(v2)).toBe(32);
  });

  test('cross', () => {
    const v1 = new Vector3(1, 0, 0);
    const v2 = new Vector3(0, 1, 0);
    const result = v1.cross(v2);
    expect(result.x).toBe(0);
    expect(result.y).toBe(0);
    expect(result.z).toBe(1);
  });

  test('length', () => {
    const v = new Vector3(3, 4, 0);
    expect(v.length()).toBe(5);
  });

  test('lengthSquared', () => {
    const v = new Vector3(3, 4, 0);
    expect(v.lengthSquared()).toBe(25);
  });

  test('normalize', () => {
    const v = new Vector3(3, 4, 0);
    const result = v.normalize();
    expect(result.x).toBeCloseTo(0.6);
    expect(result.y).toBeCloseTo(0.8);
    expect(result.z).toBe(0);
    expect(result.length()).toBeCloseTo(1);
  });

  test('negate', () => {
    const v = new Vector3(1, -2, 3);
    const result = v.negate();
    expect(result.x).toBe(-1);
    expect(result.y).toBe(2);
    expect(result.z).toBe(-3);
  });

  test('lerp', () => {
    const v1 = new Vector3(0, 0, 0);
    const v2 = new Vector3(10, 20, 30);
    const result = Vector3.lerp(v1, v2, 0.5);
    expect(result.x).toBe(5);
    expect(result.y).toBe(10);
    expect(result.z).toBe(15);
  });

  test('random', () => {
    const v = Vector3.random();
    expect(v.x).toBeGreaterThanOrEqual(0);
    expect(v.x).toBeLessThan(1);
  });

  test('randomInUnitSphere', () => {
    // Run multiple times to be sure
    for (let i = 0; i < 100; i++) {
      const v = Vector3.randomInUnitSphere();
      expect(v.lengthSquared()).toBeLessThan(1);
    }
  });
});
