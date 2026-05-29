sap.ui.define([
	"sap/ui/core/util/Export",
	"sap/ui/core/util/ExportTypeCSV",
	"sap/m/MessageBox"
], function (Export, ExportTypeCSV, MessageBox) {
	"use strict";

	return {

		downloadLineasTableExcel: function (oModel, property) {
			var oExport = new Export({
				exportType: new ExportTypeCSV({
					separatorChar: ";",
					charset: "utf-8"
				}),
				models: oModel,
				rows: {
					path: property
				},
				columns: [{
					name: "ID Novedad",
					template: {
						content: "{IdNovedad}"
					}
				}, {
					name: "Id PagoTran",
					template: {
						content: "{Id_Cammesa}"
					}
				}, {
					name: "Nombre",
					template: {
						content: "{Tplnr}"
					}
				}, {
					name: "Tension",
					template: {
						content: "{Tension}"
					}
				}, {
					name: "KM",
					template: {
						content: "{Longitud}"
					}
				}, {
					name: "Cat Linea",
					template: {
						content: {
							path: "Clpenaliza"
						}
					}
				}, {
					name: "ES",
					template: {
						content: "{FechaDispo}"
					}
				}, {
					name: "FS",
					template: {
						content: "{FechaIndis}"
					}
				}, {
					name: "Tiempo",
					template: {
						content: "{Tiempo}"
					}
				}, {
					name: "Tipo de Salida",
					template: {
						content: "{Tysal}"
					}
				}, {
					name: "Rest",
					template: {
						content: "{Rest}"
					}
				}, {
					name: "RD",
					template: {
						content: "{Rd}"
					}
				}, {
					name: "Autorizada",
					template: {
						content: "{Auth}"
					}
				}, {
					name: "Nemo",
					template: {
						content: "{Nemo}"
					}
				}, {
					name: "Descuento FT",
					template: {
						content: "{= ${DescTf} ? 'Si' : 'No'}"
					}
				}, {
					name: "Monto Penalidad",
					template: {
						content: "{MontoPenalidad}"
					}
				}, {
					name: "Monto Remuneración Perdida",
					template: {
						content: "{MontoRemunPerdida}"
					}
				}, {
					name: "UXT",
					template: {
						content: "{UXTValor}"
					}
				}, {
					name: "Incremento DIMA",
					template: {
						content: "{DIMA}"
					}
				}, {
					name: "Supervision",
					template: {
						content: "{Supervision}"
					}
				}, {
					name: "Region",
					template: {
						content: "{Region}"
					}
				}, {
					name: "Observaciones",
					template: {
						content: "{Observ}"
					}
				}]
			});
			oExport.saveFile("TblLineas").catch(function (oError) {
				MessageBox.error("Error al descargar el archivo de excel\n\n" + oError);
			}).then(function () {
				oExport.destroy();
			});
		}
	};

});
