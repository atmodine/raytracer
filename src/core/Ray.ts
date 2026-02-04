import { Vector3 } from '../math/Vector3';

export class Ray {
    constructor(public origin: Vector3, public direction: Vector3) {}

    pointAt(t: number): Vector3 {
        return this.origin.add(this.direction.multiply(t));
    }
}
