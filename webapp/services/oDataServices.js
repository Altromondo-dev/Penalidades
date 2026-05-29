sap.ui.define([], function () {
	"use strict";
	return {
		getModel: function () {
			if (!this._model) {
				
				const appModel = sap.ui.getCore().getModel("appCurrentInfo")
				var mBaseUrl = appModel.getProperty("/appUrl")
				var url = mBaseUrl + "/destinations/SAP_Gateway/sap/opu/odata/sap/Z_SCP_OPERACIONES_SRV/";
				this._model = new sap.ui.model.odata.ODataModel(url, {
					metadataUrlParams: {
						"sap-language": "ES"
					},
					serviceUrlParams: {
						"sap-language": "ES"
					},
					json: true
				});
			}
			return this._model;
		},

		getSet: function (set, successCallback, errorCallback) {
			var odataModel = this.getModel();
			odataModel.read(set, {
				success: successCallback,
				error: errorCallback
			});
		}
	};
});
