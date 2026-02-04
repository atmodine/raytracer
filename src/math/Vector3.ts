export class Vector3 {
  constructor(public readonly x: number, public readonly y: number, public readonly z: number) {}

  add(v: Vector3): Vector3 {
    return new Vector3(this.x + v.x, this.y + v.y, this.z + v.z);
  }

  subtract(v: Vector3): Vector3 {
    return new Vector3(this.x - v.x, this.y - v.y, this.z - v.z);
  }

  multiply(scalar: number): Vector3 {
    return new Vector3(this.x * scalar, this.y * scalar, this.z * scalar);
  }

  divide(scalar: number): Vector3 {
    return new Vector3(this.x / scalar, this.y / scalar, this.z / scalar);
  }

  dot(v: Vector3): number {
    return this.x * v.x + this.y * v.y + this.z * v.z;
  }

  cross(v: Vector3): Vector3 {
    return new Vector3(
      this.y * v.z - this.z * v.y,
      this.z * v.x - this.x * v.z,
      this.x * v.y - this.y * v.x
    );
  }

  length(): number {
    return Math.sqrt(this.lengthSquared());
  }

  lengthSquared(): number {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }

  normalize(): Vector3 {
    const len = this.length();
    return this.divide(len);
  }

  negate(): Vector3 {
    return new Vector3(-this.x, -this.y, -this.z);
  }

  static lerp(a: Vector3, b: Vector3, t: number): Vector3 {
    return a.multiply(1 - t).add(b.multiply(t));
  }

  static random(): Vector3 {
    return new Vector3(Math.random(), Math.random(), Math.random());
  }

  static randomInUnitSphere(): Vector3 {
    while (true) {
      const p = Vector3.random().multiply(2).subtract(new Vector3(1, 1, 1));
      if (p.lengthSquared() < 1) {
        return p;
      }
    }
  }
}
