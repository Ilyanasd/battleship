/*jslint browser this */
/*global _, shipFactory, player, utils */

(function (global) {
  "use strict";

  var ship = { dom: { parentNode: { removeChild: function () {} } } };

  var player = {
    grid: [],
    tries: [],
    fleet: [],
    game: null,
    activeShip: 0,
    init: function () {
      // créé la flotte
      this.fleet.push(shipFactory.build(shipFactory.TYPE_BATTLESHIP));
      this.fleet.push(shipFactory.build(shipFactory.TYPE_DESTROYER));
      this.fleet.push(shipFactory.build(shipFactory.TYPE_SUBMARINE));
      this.fleet.push(shipFactory.build(shipFactory.TYPE_SMALL_SHIP));

      // créé les grilles
      this.grid = utils.createGrid(10, 10);
      this.tries = utils.createGrid(10, 10);
    },
    setGame: function (game) {
      this.game = game;
    },
    play: function (col, line) {
      // appel la fonction fire du game, et lui passe une calback pour récupérer le résultat du tir
      this.game.fire(
        this,
        col,
        line,
        _.bind(function (hasSucced) {
          if (this.tries[line][col] === false) {
            return "Vous n'avez toujours rien touché!";
          }

          if (this.tries[line][col] === true) {
            return "Le navire est déjà touché à cet endroit!";
          }

          this.tries[line][col] = hasSucced;
          this.renderTries(document.getElementsByClassName("main-grid")[0]);
        }, this)
      );
    },
    isShipOk: function (callback) {
      setTimeout(function () {
        callback();
      }, 1000);
    },
    // quand il est attaqué le joueur doit dire si il a un bateaux ou non à l'emplacement choisi par l'adversaire
    receiveAttack: function (col, line, callback) {
      var succeed = false;

      if (this.grid[line][col] !== 0) {
        succeed = true;
        this.grid[line][col] = 0;
      }

      callback.call(undefined, succeed);
    },
    setActiveShipPosition: function (x, y, button) {
      var ship = this.fleet[this.activeShip];
      var i = 0;

      if (button === 2) {
        ship.dom.style.transform = "rotate(90deg)";

        while (i < ship.getLife()) {
          if (this.grid[y + i][x] !== 0) {
            return false;
          }

          this.grid[y + i][x] = ship.getId();

          i++;
        }
      } else {
        while (i < ship.getLife()) {
          if (this.grid[y][x + i] !== 0) {
            return false;
          }

          this.grid[y][x + i] = ship.getId();

          i++;
        }
      }

      return true;
    },
    clearPreview: function () {
      this.fleet.forEach(function (ship) {
        if (ship.dom.parentNode) {
          ship.dom.parentNode.removeChild(ship.dom);
        }
      });
    },
    resetShipPlacement: function () {
      this.clearPreview();

      this.activeShip = 0;
      this.grid = utils.createGrid(10, 10);
    },
    activateNextShip: function () {
      if (this.activeShip < this.fleet.length - 1) {
        this.activeShip += 1;
        return true;
      } else {
        return false;
      }
    },
    renderTries: function (grid) {
      this.tries.forEach(function (row, rid) {
        row.forEach(function (val, col) {
          var node = grid.querySelector(
            ".row:nth-child(" +
              (rid + 1) +
              ") .cell:nth-child(" +
              (col + 1) +
              ")"
          );

          if (val === true) {
            node.style.backgroundColor = "#e60019";
          } else if (val === false) {
            node.style.backgroundColor = "#aeaeae";
          }
        });
      });
    },
    renderShips: function () {},
  };

  global.player = player;
})(this);
