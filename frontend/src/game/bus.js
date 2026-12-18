import Phaser from "phaser";

// React and Phaser talk to each other by sending messages through this.
export const bus = new Phaser.Events.EventEmitter();
