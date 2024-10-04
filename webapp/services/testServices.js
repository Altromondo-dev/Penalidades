sap.ui.define([], function () {
	"use strict";

	return {
		loadDataCsv: function () {
          return [{
				equipo: 1,
				consulta: "si",
				fecha: new Date(),
				inicio: "si"
			},
			{
				equipo: 2,
				consulta: "si",
				fecha: new Date(100000000),
				inicio: "NO"
			}]
			;
		}

	};
});