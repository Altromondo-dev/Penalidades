sap.ui.define([
	"Transener/Operaciones/Penalidades/services/oDataServices",
	"Transener/Operaciones/Penalidades/utils/FioriComponentHelper",
	"sap/m/MessageToast"
], function(oDataServices, FioriComponentHelper, MessageToast) {
	"use strict";
	return {
		saveNovedad: function(data, onSuccessCallback, onErrorCallback) {
			var odataModel = oDataServices.getModel();
			odataModel.create("/NovedadesServicioSet", data, {
				success: onSuccessCallback,
				error: onErrorCallback
			});
		},
		
		//TODO esto esta mal, pensar otra manera
		getModel: function() {
			return oDataServices.getModel();
		},
		
		loadServices: function(onSuccessCallback, onErrorCallback) {
			var that = this;
			var oDataModel = oDataServices.getModel();
			oDataModel.read("/NovedadesSet", {
				success: function(res) {
					that.loadServiceModel("NovedadesSet", {
						"NovedadesSet": res.results
					});
				},
				error: function() {
					MessageToast.show("error:  " + error);
				}
			});

			oDataModel.read("/TiposSet", {
				success: function(res) {
					that.loadServiceModel("TiposSet", {
						"TiposSet": res.results
					});
				},
				error: function() {
					MessageToast.show("error:  " + error);
				}
			});

			oDataModel.read("/UbicacionesSet", {
				success: function(res) {
					that.loadServiceModel("UbicacionesSet", {
						"UbicacionesSet": res.results
					});
				},
				error: function() {
					MessageToast.show("error:  " + error);
				}
			});

			oDataModel.read("/MotivosSet", {
				success: function(res) {
					that.loadServiceModel("MotivosSet", {
						"MotivosSet": res.results
					});
				},
				error: function() {
					MessageToast.show("error:  " + error);
				}
			});

			oDataModel.read("/ClimasSet", {
				success: function(res) {
					that.loadServiceModel("ClimasSet", {
						"ClimasSet": res.results
					});
				},
				error: function() {
					MessageToast.show("error:  " + error);
				}
			});

			oDataModel.read("/DispActuantesSet", {
				success: function(res) {
					that.loadServiceModel("DispActuantesSet", {
						"DispActuantesSet": res.results
					});
				},
				error: function() {
					MessageToast.show("error:  " + error);
				}
			});

			oDataModel.read("/AreasResponsablesSet", {
				success: function(res) {
					that.loadServiceModel("AreasResponsablesSet", {
						"AreasResponsablesSet": res.results
					});
				},
				error: function() {
					MessageToast.show("error:  " + error);
				}
			});

			oDataModel.read("/CausasSet", {
				success: function(res) {
					that.loadServiceModel("CausasSet", {
						"CausasSet": res.results
					});
				},
				error: function() {
					MessageToast.show("error:  " + error);
				}
			});

			oDataModel.read("/UbicacionesFallasSet", {
				success: function(res) {
					that.loadServiceModel("UbicacionesFallasSet", {
						"UbicacionesFallasSet": res.results
					});
				},
				error: function() {
					MessageToast.show("error:  " + error);
				}
			});

			oDataModel.read("/TipificacionesFallasSet", {
				success: function(res) {
					that.loadServiceModel("TipificacionesFallasSet", {
						"TipificacionesFallasSet": res.results
					});
				},
				error: function() {
					MessageToast.show("error:  " + error);
				}
			});

			oDataModel.read("/FixedValuesSet", {
				filters: [
					new sap.ui.model.Filter({
						filters: [
							new sap.ui.model.Filter("Tabname", sap.ui.model.FilterOperator.EQ, "ZTAP_OP_NS_GRAL"),
							new sap.ui.model.Filter("Fieldname", sap.ui.model.FilterOperator.EQ, "TIPO_PERTURBACION")
						],
						and: true
					})
				],
				success: function(res) {
					that.loadServiceModel("TipoPerturbacionesSet", {
						"TipoPerturbacionesSet": res.results
					});
				},
				error: function() {
					MessageToast.show("error:  " + error);
				}
			});
		},

		loadServiceModel: function(modelName, data) {
			var component = FioriComponentHelper.getComponent();
			var model = component.byId("App").getModel(modelName);
			if (!model) {
				model = new sap.ui.model.json.JSONModel();
				component.byId("App").setModel(model, modelName);
			}
			model.setData(data);
		}
		
	};
});