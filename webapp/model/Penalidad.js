sap.ui.define([
	//utils
	"Transener/Operaciones/Penalidades/utils/FioriComponentHelper"
], function(FioriComponentHelper) {
	"use strict";

	return {

		getModel: function() {
			//gets component
	    	var component = FioriComponentHelper.getComponent();
			//gets model
			var jsonModel = component.byId("App").getModel("PenalidadData");
			//checks if model exists
			if (!jsonModel) {
				jsonModel = new sap.ui.model.json.JSONModel();
				jsonModel.setSizeLimit(9999);
				//sets model
				component.byId("App").setModel(jsonModel, "PenalidadData");
			}
			return jsonModel;
		},

		initializeModel: function() {
			//gets default clearing date
			//sets data
			var data = {};
			var model = this.getModel();
			model.setData(data);
		},
		
		getData: function() {
			return [{
				id: 1,
				causa: "causa de penalidad",
				descripcion: "Lorem ipsum sit amot"
			}, {
				id: 2,
				causa: "Otra causa de penalidad",
				descripcion: "Lorem sit amot ipsum "
			}];
		}

	};
});