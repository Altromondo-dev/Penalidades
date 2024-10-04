sap.ui.define([], function () {

    "use strict";

	return {

		percentages: {},
		bases: {},
		coefs: {},

		setBases: function (bases) {
			this.bases = bases;
		},

		setPercentages: function (percentages) {
			this.percentages = percentages;
		},
		
		setCoefs: function(coefs) {
			this.coefs = coefs;	
		},

		calcPenalidadLinea: function (data) {
			var coefLT5Hs = this.calcCoefLT5Hs(data);
			var tiempoLT5Hs = this.calcTiempoLT5Hs(data);
			var coefGT5Hs = this.calcCoefGT5Hs(coefLT5Hs);
			var tiempoGT5Hs = this.calcTiempoGT5Hs(data, tiempoLT5Hs);
			var pesosPorHs = this.calcPesosPorHs(data);
			var coefProgramada = this.calcCoefProgramada(coefLT5Hs);
			var tiempoProgramada = this.calcTiempoProgramada(data);
			var longitudFinal = data.Longitud > 100 ? data.Longitud : 100;

			if (data.Tysal === "F") {
				return (coefLT5Hs * tiempoLT5Hs + coefGT5Hs * tiempoGT5Hs) * longitudFinal * pesosPorHs;
			} else {
				return longitudFinal * pesosPorHs * coefProgramada * tiempoProgramada;
			}
		},

		calcCoefLT5Hs: function (data) {
			return this.coefs[data.Clpenaliza] || 0;
		},

		calcTiempoLT5Hs: function (data) {
			if (data.Tysal === "F") {
				if (data.Auth === "S") {
					if (data.Tiempo > 1 / 6 && data.Tiempo <= 5) {
						return data.Tiempo;
					} else {
						if (data.Tiempo < 1 / 6) {
							return 0;
						} else {
							return 5;
						}
					}
				} else {
					if (data.Tiempo > 1 / 6 && data.Tiempo <= 5) {
						return data.Tiempo + 1;
					} else {
						if (data.Tiempo < 1 / 6) {
							return 1;
						} else {
							return 6;
						}
					}
				}
			} else {
				return 0;
			}
		},

		calcCoefGT5Hs: function (coefLT5Hs) {
			return coefLT5Hs / 10;
		},

		calcTiempoGT5Hs: function (data, tiempoLT5Hs) {
			if (data.Tysal === "F") {
				if (tiempoLT5Hs === 5 || tiempoLT5Hs === 6) {
					return data.Tiempo - 5;
				} else {
					return 0;
				}
			} else {
				return 0;
			}
		},

		calcPesosPorHs: function (data) {
			var perc = this.percentages[data.Nemo] || 0;
			var $PorHr = this.bases["LINEA" + data.Tension] || 0;
			return $PorHr * perc / 100;
		},

		calcCoefProgramada: function (coefLT5Hs) {
			return coefLT5Hs / 100;
		},

		calcTiempoProgramada: function (data) {
			if (data.Tysal === "P") {
				return data.Tiempo ? data.Tiempo : 0;
			} else {
				return 0;
			}
		},

		calcPenalidadTransf: function (data) {
			var $PorHr = this.calc$PorHr(data);
			var FNAConENS = this.calcFNAConENS(data, $PorHr);
			var FNASinENS = this.calcFNASinENS(data, $PorHr);
			var FAConENS = this.calcFAConENS(data, $PorHr);
			var FASinENS = this.calcFASinENS(data, $PorHr);
			var ProgConENS = this.calcProgConENS(data, $PorHr);
			var ProgSinENS = this.calcProgSinENS(data, $PorHr);
			return FNAConENS + FNASinENS + FAConENS + FASinENS + ProgConENS + ProgSinENS;
		},

		calc$PorHr: function (data) {
			var perc = this.percentages[data.Nemo] || 0;
			var $PorHr = this.bases["TRANSFORMADOR"] || 0;
			return $PorHr * perc / 100;
		},

		calcFNAConENS: function (data, $PorHr) {
			var condicion = data.Tysal + data.Auth + data.Ens;
			if (condicion === "FNS") {
				return 200 * $PorHr * data.Tiempo * data.Potencia + 200 * $PorHr * data.Potencia;
			} else {
				return 0;
			}
		},

		calcFNASinENS: function (data, $PorHr) {
			var condicion = data.Tysal + data.Auth + data.Ens;
			if (condicion === "FNN") {
				return 20 * $PorHr * data.Tiempo * data.Potencia + 20 * $PorHr * data.Potencia;
			} else {
				return 0;
			}
		},

		calcFAConENS: function (data, $PorHr) {
			var condicion = data.Tysal + data.Auth + data.Ens;
			if (condicion === "FSS") {
				return 200 * $PorHr * data.Tiempo * data.Potencia;
			} else {
				return 0;
			}
		},

		calcFASinENS: function (data, $PorHr) {
			var condicion = data.Tysal + data.Auth + data.Ens;
			if (condicion === "FSN") {
				return 20 * $PorHr * data.Tiempo * data.Potencia;
			} else {
				return 0;
			}
		},

		calcProgConENS: function (data, $PorHr) {
			var condicion = data.Tysal + data.Auth + data.Ens;
			if (condicion === "PSS") {
				return 20 * $PorHr * data.Tiempo * data.Potencia;
			} else {
				return 0;
			}
		},

		calcProgSinENS: function (data, $PorHr) {
			var condicion = data.Tysal + data.Auth + data.Ens;
			if (condicion === "PSN") {
				return 2 * $PorHr * data.Tiempo * data.Potencia;
			} else {
				return 0;
			}
		},

		calcPenalidadEquipo: function (data) {
			var $PorHr = this.calc$PorHrEquipo(data);
			var FNAConENS = this.calcFNAConENSeq(data, $PorHr);
			var FNASinENS = this.calcFNASinENSeq(data, $PorHr);
			var FAConENS = this.calcFAConENSeq(data, $PorHr);
			var FASinENS = this.calcFASinENSeq(data, $PorHr);
			var ProgConENS = this.calcProgConENSeq(data, $PorHr);
			var ProgSinENS = this.calcProgSinENSeq(data, $PorHr);
			return FNAConENS + FNASinENS + FAConENS + FASinENS + ProgConENS + ProgSinENS;
		},

		calc$PorHrEquipo: function (data) {
			var perc = this.percentages[data.Nemo] || 0;
			var $PorHr = this.bases["REACTOR DE BARRA"] || 0;
			return $PorHr * perc / 100;
		},

		calcFNAConENSeq: function (data, $PorHr) {
			var condicion = data.Tysal + data.Auth;
			if (condicion === "FN") {
				return 20 * $PorHr * data.Tiempo * data.Potencia + 20 * $PorHr * data.Potencia;
			} else {
				return 0;
			}
		},

		calcFNASinENSeq: function (data, $PorHr) {
			return 0;
		},

		calcFAConENSeq: function (data, $PorHr) {
			var condicion = data.Tysal + data.Auth;
			if (condicion === "FS") {
				return 200 * $PorHr * data.Tiempo * data.Potencia;
			} else {
				return 0;
			}
		},

		calcFASinENSeq: function (data, $PorHr) {
			return 0;
		},

		calcProgConENSeq: function (data, $PorHr) {
			return 0;
		},

		calcProgSinENSeq: function (data, $PorHr) {
			var condicion = data.Tysal + data.Auth;
			if (condicion === "PS" || condicion === "PN") {
				return 2 * $PorHr * data.Tiempo * data.Potencia;
			} else {
				return 0;
			}
		},

		calcPenalidadConex: function (data) {
            var condicion = data.Tysal + data.Auth + data.Tension;
            var $PorHr = this.calc$PorHrConex(data);
            switch (condicion) {
                case "FN500": return this.calcFN500(data, $PorHr);
                case "FN220": return this.calcFN220(data, $PorHr);
                case "FN132": return this.calcFN132(data, $PorHr);
                case "FS500": return this.calcFS500(data, $PorHr);
                case "FS220": return this.calcFS220(data, $PorHr);
                case "FS132": return this.calcFS132(data, $PorHr);
                case "P500": return this.calcP500(data, $PorHr);
                case "P220": return this.calcP220(data, $PorHr);
                case "P132": return this.calcP132(data, $PorHr);
            }
		},

		calc$PorHrConex: function (data) {
			var perc = this.percentages[data.Nemo] || 0;
			var $PorHr = this.bases["Conexion" + data.Tension] || 0;
			return $PorHr * perc / 100;
		},

		calcFN500: function (data, $PorHr) {
			return 200 * $PorHr * data.Tiempo + 200 * $PorHr;
		},

		calcFN220: function (data, $PorHr) {
			return 200 * $PorHr * data.Tiempo + 100 * $PorHr;
		},

		calcFN132: function (data, $PorHr) {
			return 200 * $PorHr * data.Tiempo + 40 * $PorHr;
		},

		calcFS500: function (data, $PorHr) {
			return 200 * $PorHr * data.Tiempo;
		},

		calcFS220: function (data, $PorHr) {
			return 100 * $PorHr * data.Tiempo;
		},

		calcFS132: function (data, $PorHr) {
			return 40 * $PorHr * data.Tiempo;
		},

		calcP500: function (data, $PorHr) {
			return 20 * $PorHr * data.Tiempo;
		},

		calcP220: function (data, $PorHr) {
			return 10 * $PorHr * data.Tiempo;
		},

		calcP132: function (data, $PorHr) {
			return 4 * $PorHr * data.Tiempo;
		},

	};
});