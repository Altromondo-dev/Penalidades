sap.ui.define([
	"sap/ui/core/util/Export",
	"sap/ui/core/util/ExportTypeCSV",
	"sap/m/MessageBox"
], function (Export, ExportTypeCSV, MessageBox) {
	"use strict";

	return {
		downloadTransformTableExcel: function (oModel, property) {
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
					name: "Ens",
					template: {
						content: "{Ens}"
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
					name: "Region",
					template: {
						content: "{Region}"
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
					name: "Observaciones",
					template: {
						content: "{Observ}"
					}
				}]
			});
			oExport.saveFile("TblTransform").catch(function (oError) {
				MessageBox.error("Error al descargar el archivo de excel\n\n" + oError);
			}).then(function () {
				oExport.destroy();
			});
		}
	};

});
