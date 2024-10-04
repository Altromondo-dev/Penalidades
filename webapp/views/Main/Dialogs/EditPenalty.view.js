sap.ui.jsview("Transener.Operaciones.Penalidades.views.Main.Dialogs.EditPenalty", {

	getControllerName: function() {
		return "Transener.Operaciones.Penalidades.views.Main.Dialogs.EditPenalty";
	},
	createContent: function(oController) {
		//page
		return new sap.m.VBox({
			items: [
				new sap.m.HBox({
					items: [
						oController.createEdit("Referencia", "Referencia", sap.m.Input),
						oController.createEdit("CodigoNovedad", "CodigoNovedad", sap.m.Input),
						oController.createEdit("TipoPerturbacion", "TipoPerturbacion", sap.m.Input)
					]
				}),
				new sap.m.HBox({
					items: [
						oController.createEdit("CodigoTipo", "CodigoTipo", sap.m.Input),
						oController.createEdit("CodigoUbicacion", "CodigoUbicacion", sap.m.Input),
						oController.createEdit("CodigoEquipo", "CodigoEquipo", sap.m.Input),
					]
				}),
				new sap.m.HBox({
					items: [
						oController.createEdit("CodigoMotivo", "CodigoMotivo", sap.m.Input),
						oController.createEdit("CodigoClima", "CodigoClima", sap.m.Input),
						oController.createEdit("CodigoDispAct", "CodigoDispAct", sap.m.Input),
					]
				}),
				new sap.m.HBox({
					items: [
						oController.createEdit("CodigoAreaResp", "CodigoAreaResp", sap.m.Input),
						oController.createEdit("CodigoCausa", "CodigoCausa", sap.m.Input),
						oController.createEdit("CodigoTipFalla", "CodigoTipFalla", sap.m.Input),
					]
				}),
				new sap.m.HBox({
					items: [
						oController.createEdit("CodigoUbicacionFalla", "CodigoUbicacionFalla", sap.m.Input),
						oController.createEdit("FechaInicio", "FechaInicio", sap.m.DatePicker, {valueType: "dateValue"}),
						oController.createEdit("HoraInicio", "HoraInicio", sap.m.TimePicker, {valueType: "dateValue"}),
					]
				}),
				new sap.m.HBox({
					items: [
						oController.createEdit("FechaFin", "FechaFin", sap.m.DatePicker, {valueType: "dateValue"}),
						oController.createEdit("HoraFina", "HoraFina", sap.m.TimePicker, {valueType: "dateValue"}),
						oController.createEdit("Anio", "Anio", sap.m.Input),
					]
				}),
				new sap.m.HBox({
					items: [
						oController.createEdit("LT", "LT", sap.m.Input),
						oController.createEdit("GenDisponibilidad", "GenDisponibilidad", sap.m.Input),
						oController.createEdit("Recierre", "Recierre", sap.m.Input),
					]
				}),
				new sap.m.HBox({
					items: [
						oController.createEdit("FechaEntDisponibilidad", "FechaEntDisponibilidad", sap.m.DatePicker, {valueType: "dateValue"}),
						oController.createEdit("HoraEntDisponibilidad", "HoraEntDisponibilidad", sap.m.TimePicker, {valueType: "dateValue"}),
						
					]
				}),
				new sap.m.HBox({
					items: [
						oController.createEdit("FechaEntServicio", "FechaEntServicio", sap.m.DatePicker, {valueType: "dateValue"}),
						oController.createEdit("HoraEntServicio", "HoraEntServicio", sap.m.TimePicker, {valueType: "dateValue"})
					]
				})

				/*new sap.m.HBox({
					items: [
						new sap.m.Text({
							text: "Descripción",
							layoutData: new sap.m.FlexItemData({
								growFactor: 1,
								baseSize: "0"
							})
						})
					]
				}),
				new sap.m.TextArea({
					width: "100%",
					layoutData: new sap.m.FlexItemData({
						growFactor: 1,
						baseSize: "0"
					})
				})*/
			]
		}).addStyleClass("requestBox"); //hack or page layout is broken, crazy things about sapui5
	}

});