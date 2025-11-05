/*jslint browser this */
/*global _, player */

(function (global) {
  "use strict";

  var computer = _.assign({}, player, {
    grid: [],
    tries: [],
    fleet: [],
    game: null,
    play: function () {
      var self = this;
      const col = Math.round(Math.random() * 9);
      const line = Math.round(Math.random() * 9);

      setTimeout(function () {
        self.game.fire(this, col, line, function (hasSucced) {
          self.tries[col][line] = hasSucced;
        });
      }, 2000);
    },
    setGame: function (game) {
      this.game = game;
    },
    isShipOk: function (callback) {
      this.fleet.forEach(function (ship) {
        let x = Math.floor(Math.random() * 7);
        const y = Math.floor(Math.random() * 9);

        for (let i = 0; i < ship.life; i++) {
          if (x + ship.life > 10 || this.grid[y][x + i] !== 0) {
            x = Math.floor(Math.random() * 7);
          }

          this.grid[y][x + i] = ship.getId();
        }
      }, this);

      setTimeout(function () {
        callback();
      }, 500);
    },
  });

  global.computer = computer;
})(this);
