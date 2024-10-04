sap.ui.define([
	"sap/ui/core/UIComponent",
	"sap/ui/Device",
	"sap/ui/table/Table",
	"Transener/Operaciones/Penalidades/model/models",
	"Transener/Operaciones/Penalidades/utils/DeviceModelHelper",
	"Transener/Operaciones/Penalidades/utils/FioriHelper",
	"Transener/Operaciones/Penalidades/utils/FioriComponentHelper"
], function(UIComponent, Device, Table, models, DeviceModelHelper, FioriHelper, FioriComponentHelper) {
	"use strict";

	return UIComponent.extend("Transener.Operaciones.Penalidades.Component", {

		metadata: {
			manifest: "json"
		},

		/**
		 * The component is initialized by UI5 automatically during the startup of the app and calls the init method once.
		 * @public
		 * @override
		 */
		init: function() {
			// call the base component's init function
			UIComponent.prototype.init.apply(this, arguments);

			// set the device model
			this.setModel(models.createDeviceModel(), "device");
		},
		
		createContent: function() {
			//sets component
			FioriComponentHelper.setComponent(this);
			// create root view
			var view = sap.ui.view({
				id: this.createId("App"),
				viewName: "Transener.Operaciones.Penalidades.views.App",
				type: "JS",
				viewData: {
					component: this
				}
			});

			//loads device model
			DeviceModelHelper.loadModel();
			//styling
			FioriHelper.loadCorporateStyling();
			//timeout
			FioriHelper.loadSessionTimeoutReload();

			return view;
		}
	});
});