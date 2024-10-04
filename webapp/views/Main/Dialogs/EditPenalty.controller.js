sap.ui.define([
	//ui
	"sap/ui/core/mvc/Controller",
	//utils
	"Transener/Operaciones/Penalidades/utils/NavigationHelper",
	"Transener/Operaciones/Penalidades/utils/FioriComponentHelper"
], function(Controller, NavigationHelper, FioriComponentHelper) {
	"use strict";

	return Controller.extend("Transener.Operaciones.Penalidades.views.Main.Dialogs.EditPenalty", {

		onInit: function() {},

		onAfterRendering: function() {

			//$("#RequestLicenseFooter").appendTo("#RequestLicenseGeneralGrid");//hack sapui5 doesn´t append it correctly
		},

		onSaveForm: function() {

		},

		createEdit: function(label, property, Class, options) {
			
			var classOptions = {};
			if(!options || !options.valueType) {
				classOptions.value = "{/" + property + "}";
			} else {
				classOptions[options.valueType] = "{/" + property + "}";
			}
			return new sap.m.HBox({
				items: [
					new sap.m.Label({
						text: "{i18n>" + label + "}"
					}).addStyleClass("formLabel"),
					new Class(
						classOptions//{value: "{/" + property + "}"}
					)
				],
				layoutData: new sap.m.FlexItemData({
						growFactor: 1,
						baseSize: "0"
					}),
					justifyContent: sap.m.FlexJustifyContent.SpaceBetween
			}).addStyleClass("line");
		}

	});
});