export class Character {
  constructor(attack, distance) {
    ((this._attack = attack),
      (this.distance = distance),
      (this._stoned = false));
  }

  get stoned() {
    return this._stoned;
  }

  set stoned(ston) {
    this._stoned = ston;
  }

  get attack() {
    const baseAttack = this._attack - this._attack * 0.1 * (this.distance - 1);
    if (this._stoned) {
      return baseAttack - Math.log2(this.distance) * 5;
    }
    return baseAttack;
  }
}

export class Magician extends Character {
  constructor(attack, distance) {
    super(attack, distance);
  }
}

export class Daemon extends Character {
  constructor(attack, distance) {
    super(attack, distance);
  }
}