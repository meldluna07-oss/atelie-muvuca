/*jslint browser: true, white: true, long: true, single: false, this: true */
/*global window */

(function () {
    "use strict";

    function Avatar(nome) {
        this.nome = nome;
        this.tomPele = "Clara";
        this.corPeleHex = "#f4ecd8";
        this.tipoCorpo = "medio";
        this.pecasVestidas = {
            acessorio: null,
            bottom: null,
            top: null
        };
    }

    Avatar.prototype.setTomPele = function (nomeTom, hexCor) {
        this.tomPele = nomeTom;
        if (hexCor) {
            this.corPeleHex = hexCor;
        }
    };

    Avatar.prototype.setTipoCorpo = function (tipo) {
        this.tipoCorpo = tipo;
    };

    Avatar.prototype.alternarPeca = function (tipo, idPeca, nomePeca) {
        if (!this.pecasVestidas.hasOwnProperty(tipo)) {
            return;
        }
        if (this.pecasVestidas[tipo] && this.pecasVestidas[tipo].id === idPeca) {
            this.pecasVestidas[tipo] = null;
        } else {
            this.pecasVestidas[tipo] = {
                id: idPeca,
                nome: nomePeca
            };
        }
    };

    Avatar.prototype.limpar = function () {
        this.pecasVestidas.top = null;
        this.pecasVestidas.bottom = null;
        this.pecasVestidas.acessorio = null;
    };

    Avatar.prototype.obterStatus = function () {
        var nomeCorpo = "Médio";
        var vestidas;
        var self = this;

        if (this.tipoCorpo === "magro") {
            nomeCorpo = "Fino";
        } else if (this.tipoCorpo === "curvo") {
            nomeCorpo = "Curvilíneo";
        }

        vestidas = Object.keys(this.pecasVestidas).map(function (chave) {
            return self.pecasVestidas[chave] ? self.pecasVestidas[chave].nome : null;
        }).filter(Boolean);

        if (vestidas.length === 0) {
            return "Avatar: Corpo " + nomeCorpo + " | Pele " + this.tomPele + " | Nenhuma peça vestida";
        }
        return "Avatar: Corpo " + nomeCorpo + " | Pele " + this.tomPele + " | Vestindo: " + vestidas.join(", ");
    };

    window.MuvucaAvatar = Avatar;
}());