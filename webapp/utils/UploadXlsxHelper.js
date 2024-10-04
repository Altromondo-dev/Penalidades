sap.ui.define([
	"sap/ui/core/UIComponent",
	"Transener/Operaciones/Penalidades/utils/DownloadTblLineas",
	"Transener/Operaciones/Penalidades/utils/DownloadTblTransform",
	"Transener/Operaciones/Penalidades/utils/DownloadTblEquipos",
	"Transener/Operaciones/Penalidades/utils/DownloadTblConexiones",
	"sap/ui/core/format/DateFormat"
], function (UIComponent, DownloadTblLineas, DownloadTblTransform, DownloadTblEquipos, DownloadTblConexiones, DateFormat) {
	"use strict";

	return {
		_dateTimeFormatter: DateFormat.getDateTimeInstance({
			pattern: "dd/MM/yyyy HH:mm"
		}),

		formateDateText: function (d) {
			if (d) {
				var date = d;
				return this._dateTimeFormatter.format(date);
			}
		},

		onProcessExcel: function (nFile, oModel, property) {
			switch (nFile) {
			case "Table_Lineas":
				oModel.getProperty(property).forEach(item => {
					item.FechaDispo = this.formateDateText(item.FechaDispo);
					item.FechaIndis = this.formateDateText(item.FechaIndis);
				});
				DownloadTblLineas.downloadLineasTableExcel(oModel, property);
				break;
			case "Table_Transform":
				oModel.getProperty(property).forEach(item => {
					item.FechaDispo = this.formateDateText(item.FechaDispo);
					item.FechaIndis = this.formateDateText(item.FechaIndis);
				});
				DownloadTblTransform.downloadTransformTableExcel(oModel, property);
				break;
			case "Table_Equipos":
				oModel.getProperty(property).forEach(item => {
					item.FechaDispo = this.formateDateText(item.FechaDispo);
					item.FechaIndis = this.formateDateText(item.FechaIndis);
				});
				DownloadTblEquipos.downloadEquiposTableExcel(oModel, property);
				break;
			case "Table_Conexiones":
				oModel.getProperty(property).forEach(item => {
					item.FechaDispo = this.formateDateText(item.FechaDispo);
					item.FechaIndis = this.formateDateText(item.FechaIndis);
				});
				DownloadTblConexiones.downloadConexionesTableExcel(oModel, property);
				break;
			}
		}
	};
});