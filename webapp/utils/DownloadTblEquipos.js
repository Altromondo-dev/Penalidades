sap.ui.define([
	"sap/ui/core/util/Export",
	"sap/ui/core/util/ExportTypeCSV",
	"sap/m/MessageBox"
], function (Export, ExportTypeCSV, MessageBox) {
	"use strict";

	return {
		downloadEquiposTableExcel: function (oModel, property) {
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
					name: "Estacion",
					template: {
						content: "{Tplnr}"
					}
				}, {
					name: "Equipo",
					template: {
						content: "{Stand}"
					}
				}, {
					name: "Mva",
					template: {
						content: "{Potencia}"
					}
				}, {
					name: "FS",
					template: {
						content: {
							path: "FechaIndis"
						}
					}
				}, {
					name: "ES",
					template: {
						content: "{FechaDispo}"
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
			oExport.saveFile("TblEquiposReactivos").catch(function (oError) {
				MessageBox.error("Error al descargar el archivo excel\n\n" + oError);
			}).then(function () {
				oExport.destroy();
			});
		}
	};

});
