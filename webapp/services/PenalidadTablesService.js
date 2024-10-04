sap.ui.define([
	"Transener/Operaciones/Penalidades/services/oDataServices"
], function (oDataServices) {
	"use strict";
	return {
		loadCoefs: function (onSuccessCallback, onErrorCallback) {
			var odataModel = oDataServices.getModel();
			odataModel.read("/PnlzCoeficienteSet", {
				success: onSuccessCallback,
				error: onErrorCallback
			});
		},
		
		loadImporteXHs: function (onSuccessCallback, onErrorCallback) {
			var odataModel = oDataServices.getModel();
			odataModel.read("/PnlzImportexHSSet", {
				success: onSuccessCallback,
				error: onErrorCallback
			});
		},
		
		loadPercentages: function (onSuccessCallback, onErrorCallback) {
			var odataModel = oDataServices.getModel();
			odataModel.read("/PnlzNemoSet", {
				success: onSuccessCallback,
				error: onErrorCallback
			});
		},
	};
});