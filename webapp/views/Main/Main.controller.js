sap.ui.define([
	//ui
	"sap/ui/core/mvc/Controller",
	"sap/ui/core/util/Export",
	"sap/ui/core/util/ExportTypeCSV",
	"sap/ui/model/FilterProcessor",
	"sap/ui/model/json/JSONModel",
	"sap/ui/core/format/NumberFormat",
	"sap/m/MessageToast",
	//utils
	"Transener/Operaciones/Penalidades/utils/NavigationHelper",
	"Transener/Operaciones/Penalidades/utils/FormatHelper",
	"Transener/Operaciones/Penalidades/utils/FioriComponentHelper",
	"Transener/Operaciones/Penalidades/utils/ValidateHelper",
	"Transener/Operaciones/Penalidades/utils/MessageBoxHelper",
	"Transener/Operaciones/Penalidades/utils/i18nTranslationHelper",
	"Transener/Operaciones/Penalidades/utils/PenalidadHelper",
	"Transener/Operaciones/Penalidades/utils/UploadXlsxHelper",
	"Transener/Operaciones/Penalidades/utils/ModelHelper",
	//models
	"Transener/Operaciones/Penalidades/model/Penalidad",
	//services
	"Transener/Operaciones/Penalidades/services/NovedadService",
	"Transener/Operaciones/Penalidades/services/OperacionesServices",
	"Transener/Operaciones/Penalidades/services/PenalidadTablesService",
	"Transener/Operaciones/Penalidades/services/AsientosService",
	"Transener/Operaciones/Penalidades/services/oDataServices",
	"Transener/Operaciones/Penalidades/services/testServices",
	"sap/ui/model/Filter",
	"sap/ui/model/FilterOperator",
], function (
	Controller, Export, ExportCsv, FilterProcessor, JSONModel, NumberFormat, MessageToast, NavigationHelper, FormatHelper, FioriComponentHelper,
	ValidateHelper, MessageBoxHelper, i18nTranslationHelper, PenalidadHelper, UploadXlsxHelper, ModelHelper, Penalidad, NovedadService, OperacionesServices,
	PenalidadTablesService, AsientosService, oDataServices, testServices, Filter, FilterOperator
) {
	"use strict";

	const PREVISIONAL = 1;
	const CONFIRMAR_PREVISIONAL = 2;
	const DEFINITIVO = 3;
	const CONFIRMAR_DEFINITIVO = 4;
	return Controller.extend("Transener.Operaciones.Penalidades.views.Main.Main", {

		saveRows: new Set(),
		changedElements: new Set(),
		number: 2456,

		onInit: function () {
			var cUrl = this.getBaseURL(); //migracion C
			const oFilterModel = new sap.ui.model.json.JSONModel({});
			this.getView().setModel(oFilterModel, "filterModel");
			this._oTblLineas = sap.ui.core.Fragment.byId("TblLineas", "lineasTable");
			this._oTblTransformadores = sap.ui.core.Fragment.byId("TblTransformadores", "transformadoresTable");
			this._oTblEquiposReactivos = sap.ui.core.Fragment.byId("TblEquiposReactivos", "equiposReactivosTable");
			this._oTblConexiones = sap.ui.core.Fragment.byId("TblConexiones", "conexionesTable");
			this._oTblAutomatismos = sap.ui.core.Fragment.byId("TblAutomatismos", "automatismosTable");
			// Penalidad model
			Penalidad.initializeModel();
			// Page model
			var oPageModel = new sap.ui.model.json.JSONModel({
				busy: false,
				editMode: false,
				saveMode: false
			});
			this.getView().setModel(oPageModel);
			// Filter model
			var oFiltersModel = new sap.ui.model.json.JSONModel();
			this.getView().setModel(oFiltersModel, "Filters");
			// Load services
			OperacionesServices.loadServices();

			var nemoModel = this.getView().getModel("nemoModel");
			if (!nemoModel) {
				nemoModel = new sap.ui.model.json.JSONModel([]);
				this.getView().setModel(nemoModel, "nemoModel");
			}


		},
		getBaseURL: function () {
			const oComponent = this.getOwnerComponent();

			const appId = oComponent.getManifestEntry("/sap.app/id");
			const appPath = appId.replaceAll(".", "/");
			const appModulePath = jQuery.sap.getModulePath(appPath);

			let jsonModel = sap.ui.getCore().getModel("appCurrentInfo");

			if (!jsonModel) {
				jsonModel = new sap.ui.model.json.JSONModel();
				jsonModel.setSizeLimit(9999);

				const sVersion = oComponent.getManifestEntry("/sap.app/applicationVersion/version");

				jsonModel.setData({
					appUrl: appModulePath,
					version: sVersion
				});

				sap.ui.getCore().setModel(jsonModel, "appCurrentInfo");
				this.getView().setModel(jsonModel, "appCurrentInfo")
			}

			return appModulePath;
		},

		//FIN migracion CF

		onAfterRendering: function () {
			this.loadSociety();
		},

		onSelectedBarTabIcon: function (oEvt) {
			let oNewModel = new JSONModel({
				"CurrentTable": ""
			});
			this.getView().setModel(oNewModel, "oModelIdentificationTable");
			let oSelectedKey = oEvt.getSource().getSelectedKey();
			switch (oSelectedKey) {
				case "transformadoresTable":
					this.getView().getModel("oModelIdentificationTable").setProperty("/CurrentTable", "tblTransformadores");
					break;
				case "equiposReactivosTable":
					this.getView().getModel("oModelIdentificationTable").setProperty("/CurrentTable", "tblEquipoReactivo");
					break;
				case "conexionesTable":
					this.getView().getModel("oModelIdentificationTable").setProperty("/CurrentTable", "tblConexiones");
					break;
				case "automatismosTable":
					this.getView().getModel("oModelIdentificationTable").setProperty("/CurrentTable", "tblAutomatismos");
					break;
				default:
					this.getView().getModel("oModelIdentificationTable").setProperty("/CurrentTable", "tblLineas");
			}
		},

		loadTables: function () {
			this.loadNemos()

			let oFiltersModel = this.getView().getModel("Filters");
			let oFilters = oFiltersModel.getData();
			this.getView().getModel().setProperty("/busy", true);
			this.loadLineas(oFilters.Desde, oFilters.Hasta);
			this.loadTransformadores(oFilters.Desde, oFilters.Hasta);
			this.loadEquiposReactivos(oFilters.Desde, oFilters.Hasta);
			this.loadConexiones(oFilters.Desde, oFilters.Hasta);
			this.loadAutomatismos(oFilters.Desde);
		},

		createColumn: function (property, Class, bindType, tableName, extraOptions, bButtonViewDetail) {
			var that = this;
			var classOptions = {
				visible: "{/editMode}",
				customData: [
					new sap.ui.core.CustomData({ key: "table", value: tableName }),
					new sap.ui.core.CustomData({ key: "prevValue", value: "{PenalidadData>" + property + "}" }),
					new sap.ui.core.CustomData({ key: "propertyName", value: property })
				]
			};

			let sControlClassName = Class.getMetadata().getName();
			let oEvent = "";

			switch (sControlClassName) {
				case "sap.m.Input":
				case "sap.m.DateTimePicker":
					oEvent = "change";
					break;
				case "sap.m.CheckBox":
					oEvent = "select";
					break;
				default:
					oEvent = "change";
			}

			// Obtener handler personalizado si fue definido
			const userHandler = extraOptions.class && extraOptions.class[oEvent];
			const originalHandler = this.changedRow.bind(this);

			if (userHandler) {
				// Combinar ambos handlers
				classOptions[oEvent] = function (oEvent) {
					originalHandler(oEvent);  // tracking de cambios
					userHandler(oEvent);     // lógica personalizada (formatter, etc.)
				};
				// Evitar que luego se sobrescriba
				delete extraOptions.class[oEvent];
			} else {
				// Solo usar el handler de tracking si no hay otro
				classOptions[oEvent] = originalHandler;
			}

			// Enlace al valor
			classOptions[bindType] = "{PenalidadData>" + property + "}";

			// Combinar con configuraciones adicionales del input (si existen)
			if (extraOptions.class) {
				Object.assign(classOptions, extraOptions.class);
			}

			var textOptions = {
				text: "{PenalidadData>" + property + "}",
				visible: "{= !${/editMode}}"
			};

			if (extraOptions.text) {
				Object.assign(textOptions, extraOptions.text);
			}

			var oButtonOptions = {
				visible: "{= !${/editMode}}",
				icon: "sap-icon://detail-view",
				text: "Ver detalle",
				press: [this.onPressViewDetail, this],
				customData: [
					new sap.ui.core.CustomData({ key: "propertyName", value: property })
				]
			};

			var flexBoxOptions = {
				width: "100%",
				items: [
					bButtonViewDetail ? new sap.m.Button(oButtonOptions) : new sap.m.Text(textOptions),
					sControlClassName === "sap.m.DateTimePicker"
						? new Class(classOptions).setDisplayFormat("dd/MM/yyyy HH:mm")
						: new Class(classOptions)
				],
				customData: [
					new sap.ui.core.CustomData({
						key: "modificado",
						value: "{= ${PenalidadData>" + property + "x" + "} ? 'SI' : 'NO' }",
						writeToDom: true
					}),
					new sap.ui.core.CustomData({
						key: "comentario",
						value: "{= ${PenalidadData>" + property + "t" + "} ? 'SI': 'NO'}",
						writeToDom: true
					})
				]
			};

			if (extraOptions.flexBox) {
				Object.assign(flexBoxOptions, extraOptions.flexBox);
			}

			var flexBox = new sap.m.FlexBox(flexBoxOptions).addStyleClass("inner-table-flexbox");
			flexBox.data("property", property);
			flexBox.data("table", tableName);

			if (tableName !== "automatismosTable") {
				if (extraOptions.event) {
					flexBox.attachBrowserEvent("click", function (oEvent) {
						let observationText = oEvent.target["value"] || "";
						let oPopover = new sap.m.Popover({
							content: [new sap.m.Text({ text: observationText, width: "200px" })],
							showHeader: false
						});
						oPopover.openBy(this, this.getDomRef());
					});
				}

				flexBox.attachBrowserEvent("dblclick", function () {
					var obj = this.getBindingContext("PenalidadData").getObject();
					var propertyt = this.data("property") + "t";
					obj.table = this.data("table");
					that.openCommentsDialog(obj, propertyt);
				});
			}

			var columnOptions = {
				width: "120px",
				label: "{i18n>" + property + "}",
				template: flexBox
			};

			if (extraOptions.column) {
				Object.assign(columnOptions, extraOptions.column);
			}

			return new sap.ui.table.Column(columnOptions);
		},


		createTextColumn: function (property, Class, bindType, tableName, extraOptions) {
			var textOptions = {
				text: "{PenalidadData>" + property + "}"
			};
			if (extraOptions.text) {
				Object.assign(textOptions, extraOptions.text);
			}
			var columnOptions = {
				width: "150px",
				label: "{i18n>" + property + "}",
				template: new sap.m.Text(textOptions)
			};
			if (extraOptions.column) {
				Object.assign(columnOptions, extraOptions.column);
			}
			return new sap.ui.table.Column(columnOptions);
		},

		onPressViewDetail: function (oEvent) {
			let oButton = oEvent.getSource();
			let oBindingContext = oButton.getBindingContext("PenalidadData");
			let oMoreDetailText = oBindingContext.getProperty(oButton.data("propertyName"));
			if (!this.oDefaultMessageDialog) {
				this.oDefaultMessageDialog = new sap.m.Dialog({
					type: sap.m.DialogType.Message,
					title: "Observaciones",
					content: new sap.m.Text({
						text: oMoreDetailText
					}),
					beginButton: new sap.m.Button({
						type: sap.m.ButtonType.Emphasized,
						text: "OK",
						press: function () {
							this.oDefaultMessageDialog.close();
						}.bind(this)
					})
				});
			}
			this.oDefaultMessageDialog.removeAllContent();
			this.oDefaultMessageDialog.addContent(new sap.m.Text({
				text: oMoreDetailText
			}));
			this.oDefaultMessageDialog.open();
		},

		floatFormat: function (value) {
			var oFloatNumberFormat = NumberFormat.getFloatInstance({
				groupingEnabled: true,
				groupingSeparator: ".",
				maxFractionDigits: 2,
				minFractionDigits: 2,
				decimalSeparator: ","
			}, sap.ui.getCore().getConfiguration().getLocale());
			return oFloatNumberFormat.format(value);
		},
		floatFormat3: function (value) {
			if (value === undefined || value === null || value === "") {
				return value;
			}
			var oFloatNumberFormat = NumberFormat.getFloatInstance({
				groupingEnabled: true,
				groupingSeparator: ".",
				maxFractionDigits: 3,
				minFractionDigits: 3,
				decimalSeparator: ","
			}, sap.ui.getCore().getConfiguration().getLocale());
			var nValue = Number(value);
			return isNaN(nValue) ? value : oFloatNumberFormat.format(nValue);
		},

		formatCurrency: function (amount, currencyKey) {
			return FormatHelper.formatCurrency(amount, currencyKey);
		},

		formatDate: function (date) {
			if (!date) {
				return null;
			}
			return FormatHelper.formatDateTime(date);
		},

		formateDateText: function (date) {
			if (!date) {
				return null;
			}
			return FormatHelper.formateDateText(date);
		},

		formatTime: function (time) {
			if (!time) {
				return null;
			}
			return FormatHelper.formatTime(time);
		},

		formatAnioMes: function (sMesdeuso, sAniodeuso) {
			return sMesdeuso + "/" + sAniodeuso;
		},

		formatAutoName: function (CodAuto) {
			const autos = {
				"1": "DAG NEA - 237KE",
				"2": "DAG COMAHUE - 137KE",
				"3": "DAT-EZ-RD EII - 253KE",
				"4": "DAG NOA",
				"5": "DAG GRAN MENDOZA",
				"6": "SMO - 217KE",
				"7": "SSAA CERRITO DE LA COSTA"
			};

			return autos[String(CodAuto)] || CodAuto || "";
		},
	formatAutoName: function (CodAuto) {
    const autos = {
        "1": "DAG NEA - 237KE",
        "2": "DAG COMAHUE - 137KE",
        "3": "DAT-EZ-RD EII - 253KE",
        "4": "DAG NOA",
        "5": "DAG GRAN MENDOZA",
        "6": "SMO - 217KE",
        "7": "SSAA CERRITO DE LA COSTA"
    };

    return autos[String(CodAuto)] || CodAuto || "";
},

		loadSociety: function () {
			var that = this;
			OperacionesServices.getModel().read("/EmpresaUsuarioSet", {
				success: function (data) {
					var empresa = data.results[0].Empresa;
					if (empresa === "999") {
						that.initSociety();
					} else {
						that.society = empresa;
						that.onAfterEmpresa();
					}
				},
				error: function (err) {
					MessageToast.show("Error:" + err);
				}
			});
		},

		initSociety: function () {
			this.dialogSociety = new sap.m.Dialog({
				type: sap.m.DialogType.Message,
				title: "Selección de Empresa",
				escapeHandler: function (oPromise) {
					oPromise.reject();
				},
				content: [
					new sap.m.VBox({
						items: [
							new sap.m.Label({
								text: "Debe seleccionar la empresa:"
							}),
							new sap.m.Select({
								change: [this.ValidateCombo, this],
								selectedKey: "{Society>/Code}",
								items: [
									new sap.ui.core.Item({
										key: "",
										text: "Elija Uno"
									}),
									new sap.ui.core.Item({
										key: "100",
										text: "TRANSENER S.A."
									}),
									new sap.ui.core.Item({
										key: "300",
										text: "TRANSBA S.A."
									})
								]
							})
						]
					})

				],
				buttons: [
					new sap.m.Button({
						icon: "sap-icon://save",
						type: sap.m.ButtonType.Emphasized,
						text: "Guardar",
						press: [this.onSelectedSociety, this]
					})
				]
			});
			var oModel = new sap.ui.model.json.JSONModel();
			this.dialogSociety.setModel(oModel, "Society");
			this.dialogSociety.open();
		},

		onSelectedSociety: function () {
			var society = this.dialogSociety.getModel("Society").getData().Code;
			if (society !== "" && typeof society !== "undefined") {
				this.society = society;
				this.onAfterEmpresa();
				this.dialogSociety.close();
			} else {
				MessageBoxHelper.showAlert("Selección de Empresa", "Debe seleccionar una de empresa!");
			}
		},

		ValidateCombo: function (oEvent) {
			var society = this.dialogSociety.getModel("Society").getData().Code;
			if (society !== "") {
				oEvent.getSource().setValueState("None");
			} else {
				oEvent.getSource().setValueState("Error");
			}
		},

		onAfterEmpresa: function () {
			this.loadPenalidadTables();
		},

		loadPenalidadTables: function () {
			var k = 0;
			var that = this;
			//TODO mejorar con promises
			PenalidadTablesService.loadPercentages(function (res) {
				var results = res.results;
				var map = {};
				results.forEach(function (el) {
					map[el.Nemo] = el.Perc;
				});
				PenalidadHelper.setPercentages(map);
				if (++k === 3) {
					that.loadTables.bind(that)();
				}
			});
			PenalidadTablesService.loadImporteXHs(function (res) {
				var results = res.results;
				var map = {};
				results.forEach(function (el) {
					map[el.DescTipo] = el.Precioxhs;
				});
				PenalidadHelper.setBases(map);
				if (++k === 3) {
					that.loadTables.bind(that)();
				}
			});
			PenalidadTablesService.loadCoefs(function (res) {
				var results = res.results;
				var map = {};
				results.forEach(function (el) {
					map[el.Clpenaliza] = el.Coeflt5hs;
				});
				PenalidadHelper.setCoefs(map);
				if (++k === 3) {
					that.loadTables.bind(that)();
				}
			});
		},

		onEditTable: function () {
			this.getView().getModel().setProperty("/editMode", true);
		},

		onSaveTable: function () {
			var that = this;
			var pageModel = this.getView().getModel();
			pageModel.setProperty("/editMode", false);
			pageModel.setProperty("/saveMode", false);
			pageModel.setProperty("/busy", true);
			var arrayRows = Array.from(this.saveRows);
			var savePromises = arrayRows.map(function (obj) {
				return new Promise(function (resolve, reject) {
					var table = obj.table;
					delete (obj.table);
					switch (table) {
						case "lineasTable":
							NovedadService.saveLinea(obj, resolve, reject);
							break;
						case "transformadoresTable":
							NovedadService.saveTransformador(obj, resolve, reject);
							break;
						case "equiposReactivosTable":
							NovedadService.saveEquipoReactivo(obj, resolve, reject);
							break;
						case "conexionesTable":
							NovedadService.saveConexion(obj, resolve, reject);
							break;
						case "automatismosTable":
							NovedadService.saveAutomatismos(obj, resolve, reject);
							break;
					}
				});
			});
			var myArr = Array.from(this.changedElements);
			myArr.forEach(function (item) {
				if (item.data("prevValue") !== item.data("rPrevValue")) {
					var row = item.getBindingContext("PenalidadData").getObject();
					row[item.data("propertyName") + "x"] = true;
				}
				item.data("rPrevValue", null);
			});
			this.saveRows = new Set();
			this.changedElements = new Set();
			this.getView().getModel("PenalidadData").refresh();
			function reflect(promise) {
				return promise.then(
					function (v) {
						return {
							v: v,
							status: "resolved"
						};
					},
					function (e) {
						return {
							e: e,
							status: "rejected"
						};
					}
				);
			}
			Promise.all(savePromises.map(reflect)).then(function (results) {
				var rejected = results.filter(function (x) {
					return x.status === "rejected";
				});
				//error management
				if (rejected.length >= 1) {
					MessageBoxHelper.showAlert("Error", "ErrorSavingChanges");
				} else {
					MessageBoxHelper.showAlert("Grabado", "ChangesSaved");
				}
				// Recargar las tablas SOLO despues de confirmar los guardados en backend.
				// Antes this.loadTables() se llamaba fuera del .then(), disparando la
				// recarga (GET) antes de terminar los create (POST): la UI mostraba datos
				// viejos y no reflejaba las tildes manuales (ManualPena/ManualPerd) ni los
				// montos guardados. loadTables() resetea /busy en sus callbacks.
				that.loadTables();
			});
		},

		onEnterRowManually: function () {
			let oView = this.getView(),
				oModelIdentificationTable = oView.getModel("oModelIdentificationTable");
			if (oModelIdentificationTable !== undefined) {
				let sCurrentView = oModelIdentificationTable.getProperty("CurrentTable");
				switch (sCurrentView) {
					case "tblTransformadores":
						break;
					case "tblEquipoReactivo":
						break;
					case "tblConexiones":
						break;
					case "tblAutomatismos":
						break;
					default:
						break;
				}
			} else {
				let aItems = this._oTblLineas.getBinding()["oList"];
				if (aItems !== undefined) {
					let newObject = {};
					Object.assign(newObject, aItems[0]);
					let valueDefault = this.resetValueNewObject(newObject);
					aItems.push(valueDefault);
					this.oView.getModel("PenalidadData").setProperty("/PenalidadesLineas", aItems);
					this._oTblLineas.getBinding().refresh(true);
				} else {
					aItems = [];
					aItems.push(valueDefault);
					this.oView.getModel("PenalidadData").setProperty("/PenalidadesLineas", aItems);
				}
			}
		},

		resetValueNewObject: function (oNewObject) {
			Object.keys(oNewObject).forEach(key => {
				if (typeof (oNewObject[key]) === "string") {
					oNewObject[key] = "";
				}
				if (typeof (oNewObject[key]) === "boolean") {
					oNewObject[key] = false;
				}
				if (typeof (oNewObject[key]) === "number") {
					oNewObject[key] = 0;
				}
				if (typeof (oNewObject[key]) === "object") {
					oNewObject[key] = new Date();
				}
			});
			return oNewObject;
		},

		onCancelTable: function () {
			this.saveRows = new Set();
			var pageModel = this.getView().getModel();
			pageModel.setProperty("/busy", true);
			pageModel.setProperty("/editMode", false);
			pageModel.setProperty("/saveMode", false);
			this.loadTables();
		},

		search: function () {
			this.loadTables();
		},

		loadTable: function () {
			var pageModel = this.getView().getModel();
			var table = pageModel.getProperty("/currentTable");
			this.changedTable(null, table);
		},

		changedRow: function (evt) {
			var toSave = evt.getSource().getBindingContext("PenalidadData").getObject();
			toSave.table = evt.getSource().data("table");
			evt.getSource().data("rPrevValue", evt.getSource().data("rPrevValue") || evt.getSource().data("prevValue"));
			this.saveRows.add(toSave);
			this.changedElements.add(evt.getSource());
		},

		onDeletePenalty: function (oEvent) {
			var item = oEvent.getSource().getParent();
			var table = oEvent.getSource().getParent().getParent();
			var toRemove = table.indexOfItem(item);
			var model = this.getView().getModel("PenalidadData");
			model.getData().Penalidades.splice(toRemove, 1);
			model.refresh();
		},

		onEmployeePress: function () {
			var columns = [{
				name: "Dni",
				template: {
					content: "{Dni}"
				}
			}, {
				name: "Nombre",
				template: {
					content: "{Nombre}"
				}
			}, {
				name: "Apellido",
				template: {
					content: "{Apellido}"
				}
			}, {
				name: "Legajo",
				template: {
					content: "{Legajo}"
				}
			}, {
				name: "Correo",
				template: {
					content: "{Correo}"
				}
			}];
			var oModel = this._dialog.getModel("Employee");
			this.exportModel(oModel, "/Employee", columns, ";");

		},

		_save: function (exportCsv) {
			exportCsv.saveFile().always(function () {
				this.destroy();
			});
		},

		exportModel: function (model, contextPath, columns, csvSeparator) {
			var oExport = new sap.ui.core.util.Export({
				exportType: new sap.ui.core.util.ExportTypeCSV({
					separatorChar: (csvSeparator) ? csvSeparator : ";"
				}),
				models: model,
				rows: {
					path: contextPath
				},
				columns: columns
			});
			this._save(oExport);
		},

		onDownloadExcelTwo: function () {
			let oModelLineTable = this._oTblLineas.getModel("PenalidadData"),
				oPropertyLineTable = "/PenalidadesLineas";
			UploadXlsxHelper.onProcessExcel("Table_Lineas", oModelLineTable, oPropertyLineTable);
			let oModelTransformTable = this._oTblTransformadores.getModel("PenalidadData"),
				oPropertyTransformTable = "/PenalidadesTransformadores";
			UploadXlsxHelper.onProcessExcel("Table_Transform", oModelTransformTable, oPropertyTransformTable);
			let oModelEquiposTable = this._oTblTransformadores.getModel("PenalidadData"),
				oPropertyEquiposTable = "/PenalidadesEquipos";
			UploadXlsxHelper.onProcessExcel("Table_Equipos", oModelEquiposTable, oPropertyEquiposTable);
			let oModelConexionesTable = this._oTblTransformadores.getModel("PenalidadData"),
				oPropertyConexionesTable = "/PenalidadesConexiones";
			UploadXlsxHelper.onProcessExcel("Table_Conexiones", oModelConexionesTable, oPropertyConexionesTable);
		},

		exportarcsvpenalidad: function (set, headers, properties) {
			this.exportOdataToCSV({
				headers: headers,
				properties: properties,
				oDataModel: oDataServices.getModel(),
				entitySet: set,
				serverFilters: function () { },
				clientFilters: function () { },
				fileName: "descarga.csv"
			});
		},

		exportCsvTest: function () {
			var a = testServices.loadDataCsv();
			var csv = [];
			for (var i = 0; i < a.length; i++) {
				var fuera = a[i];
				var row = [];
				for (var property in fuera) {
					row.push(fuera[property]);
				}
				csv.push(row.join(";"));
			}
		},

		exportOdataToCSV: function (options) {
			var fd = FilterProcessor;
			//serverFilters, clientFilters, successCallback, errorCallback
			var serverFilters = options.serverFilters;
			var clientFilters = options.clientFilters;
			var successCallback = options.successCallback;
			var errorCallback = options.errorCallback;
			var headers = options.headers;
			var properties = options.properties; //array of properties in order to headers
			var csv = [];
			csv.push(headers.join(";"));
			function evaluateMultiFilter(multiFilter, obj) {
				var isAnd = !!multiFilter.bAnd;
				var filters = multiFilter.aFilters;
				var result = isAnd;
				for (var i = 0; i < filters.length; i++) {
					var childFilter = filters[i];
					// eslint-disable-next-line no-use-before-define
					var match = evaluateFilter(childFilter, obj);
					if (isAnd) {
						// if operator is AND, first non matching filter breaks
						if (!match) {
							result = false;
							break;
						}
					} else {
						// if operator is OR, first matching filter breaks
						if (match) {
							result = true;
							break;
						}
					}
				}
				return result;
			}
			function evaluateFilter(filter, obj) {
				if (filter.aFilters) {
					return evaluateMultiFilter(filter, obj);
				}
				var fnTest = fd.getFilterFunction(filter);
				var value = obj[filter.sPath];
				if (!filter.fnCompare || filter.bCaseSensitive !== undefined) {
					value = fd.normalizeFilterValue(value, filter.bCaseSensitive);
				}
				return value !== undefined && fnTest(value);
			}
			function groupFilters(aFilters) {
				var sCurPath, mSamePath = {},
					aResult = [];
				function getFilter(aFilters, bAnd) {
					if (aFilters.length === 1) {
						return aFilters[0];
					}
					if (aFilters.length > 1) {
						return new sap.ui.model.Filter(aFilters, bAnd);
					}
					return undefined;
				}
				if (!aFilters || aFilters.length === 0) {
					return undefined;
				}
				// No need for grouping if only a single filter is contained
				if (aFilters.length === 1) {
					return aFilters[0];
				}
				// Collect filters on same path, make sure to keep order as before for compatibility with tests
				aFilters.forEach(function (oFilter) {
					if (oFilter.aFilters || oFilter.sVariable) { // multi/lambda filter
						sCurPath = "__multiFilter";
					} else {
						sCurPath = oFilter.sPath;
					}
					if (!mSamePath[sCurPath]) {
						mSamePath[sCurPath] = [];
					}
					mSamePath[sCurPath].push(oFilter);
				});
				// Create ORed multifilters for all filter groups
				for (var sPath in mSamePath) {
					aResult.push(getFilter(mSamePath[sPath], sPath === "__multiFilter")); // multi filters are ANDed
				}
				return getFilter(aResult, true); //AND
			}
			var clientFilter = clientFilters && groupFilters(clientFilters);
			var oDataModel = options.oDataModel;
			oDataModel.read(options.entitySet, {
				filters: serverFilters || [],
				success: function (data) {
					var arr = data.results;
					if (clientFilter) {
						arr = arr.filter(function (obj) {
							return evaluateFilter(clientFilter, obj);
						});
					}
					for (var i = 0; i < arr.length; i++) {
						var obj = arr[i];
						var row = [];
						for (var propertyIndex in properties) {
							var property = properties[propertyIndex];
							if (typeof property === "object") {
								var value = obj[property.path];
								//this only accepts values, except the property name
								//the property name is the first value sent to the formatter
								if (property.formatter) {
									if (property.extraParams) {
										var args = [value].concat(property.extraParams);
										value = property.formatter.apply(this, args);
									} else {
										value = property.formatter(value);
									}
								}
								row.push("\"" + value + "\"");
							} else {
								row.push("\"" + obj[property] + "\"");
							}
						}
						csv.push(row.join(";"));
					}
					var string = csv.join("\n");
					var blob = new Blob(["\ufeff" + string], {
						type: "text/csv;charset=utf-8;"
					});
					if (navigator.msSaveBlob) { // IE 10+
						navigator.msSaveBlob(blob, options.fileName);
					} else {
						var link = document.createElement("a");
						var url = URL.createObjectURL(blob);
						var isSafari = navigator.userAgent.indexOf("Safari") !== -1 && navigator.userAgent.indexOf("Chrome") === -1;
						if (isSafari) { //if Safari open in new window to save file with random filename.
							link.setAttribute("target", "_blank");
						}
						link.setAttribute("href", url);
						link.setAttribute("download", options.fileName);
						link.style = "visibility:hidden";
						document.body.appendChild(link);
						link.click();
						document.body.removeChild(link);
					}
					if (successCallback) {
						successCallback(1);
					}
				},
				error: function (err) {
					if (errorCallback) {
						errorCallback(err);
					}
				}
			});
		},

		getDescFromSet: function (property) {
			return function (code, array) {
				if (!array || !array.length) {
					return code;
				}
				for (var i = array.length; i--;) {
					if (array[i]["Codigo" + property] === code) {
						return array[i]["Desc" + property];
					}
				}
				return code;
			};
		},

		loadLineas: function (fechaDesde, fechaHasta) {
			var that = this;
			var filters = [new sap.ui.model.Filter({
				path: "Empresa",
				operator: sap.ui.model.FilterOperator.EQ,
				value1: this.society
			})];
			if (fechaDesde && fechaHasta) {
				filters.push(new sap.ui.model.Filter({
					path: "FechaIndis",
					operator: sap.ui.model.FilterOperator.GE,
					value1: fechaDesde
				}));
				filters.push(new sap.ui.model.Filter({
					path: "FechaDispo",
					operator: sap.ui.model.FilterOperator.LE,
					value1: fechaHasta
				}));
			} else if (fechaDesde) {
				filters.push(new sap.ui.model.Filter({
					path: "FechaIndis",
					operator: sap.ui.model.FilterOperator.GE,
					value1: fechaDesde
				}));
			} else if (fechaHasta) {
				filters.push(new sap.ui.model.Filter({
					path: "FechaDispo",
					operator: sap.ui.model.FilterOperator.LE,
					value1: fechaHasta
				}));
			}
			NovedadService.loadNovedadesLineas(filters, function (res) {
				var component = FioriComponentHelper.getComponent();
				var jsonModel = component.byId("App").getModel("PenalidadData");
				var results = res.results;
				results.forEach(function (el) {
					el.Penalidad = PenalidadHelper.calcPenalidadLinea(el);
					el.FechaIndis = el.FechaIndis ? new Date(el.FechaIndis.getTime() + el.FechaIndis.getTimezoneOffset() * 60 * 1000) : null;
					el.FechaDispo = el.FechaDispo ? new Date(el.FechaDispo.getTime() + el.FechaDispo.getTimezoneOffset() * 60 * 1000) : null;
					el.MontoPenalidad = that.floatFormat(el.MontoPenalidad);
					el.MontoRemunPerdida = that.floatFormat(el.MontoRemunPerdida);
					el.UXTValor = that.floatFormat(el.UXTValor);
					el.DIMA = that.floatFormat(el.DIMA);
					el.Tiempo = that.floatFormat(el.Tiempo);
					el.Rest = that.floatFormat(el.Rest);
					el.Longitud = that.floatFormat(el.Longitud);
					el.Supervision = that.floatFormat3(el.Supervision);
					el.Auth = el.Auth === "S" ? "Si" : "No";
				});
				jsonModel.setProperty("/PenalidadesLineas", results);
				that._oTblLineas.bindRows("PenalidadData>/PenalidadesLineas");
				var pageModel = that.getView().getModel();
				pageModel.setProperty("/busy", false);
			});
		},

		floatFormatPotencia: function (value) {
			var oFloatNumberFormat = NumberFormat.getFloatInstance({
				groupingEnabled: true,
				groupingSeparator: "",
				maxFractionDigits: 2,
				minFractionDigits: 2,
				decimalSeparator: ","
			}, sap.ui.getCore().getConfiguration().getLocale());
			return oFloatNumberFormat.format(value);
		},

		loadTransformadores: function (fechaDesde, fechaHasta) {
			var that = this;
			var filters = [new sap.ui.model.Filter({
				path: "Empresa",
				operator: sap.ui.model.FilterOperator.EQ,
				value1: this.society
			})];
			if (fechaDesde && fechaHasta) {
				filters.push(new sap.ui.model.Filter({
					path: "FechaIndis",
					operator: sap.ui.model.FilterOperator.GE,
					value1: fechaDesde
				}));
				filters.push(new sap.ui.model.Filter({
					path: "FechaDispo",
					operator: sap.ui.model.FilterOperator.LE,
					value1: fechaHasta
				}));
			} else if (fechaDesde) {
				filters.push(new sap.ui.model.Filter({
					path: "FechaIndis",
					operator: sap.ui.model.FilterOperator.GE,
					value1: fechaDesde
				}));
			} else if (fechaHasta) {
				filters.push(new sap.ui.model.Filter({
					path: "FechaDispo",
					operator: sap.ui.model.FilterOperator.LE,
					value1: fechaHasta
				}));
			}
			NovedadService.loadNovedadesTransformadores(filters, function (res) {
				var component = FioriComponentHelper.getComponent();
				var jsonModel = component.byId("App").getModel("PenalidadData");
				var results = res.results;
				results.forEach(function (el) {
					el.Penalidad = PenalidadHelper.calcPenalidadTransf(el);
					el.FechaIndis = el.FechaIndis ? new Date(el.FechaIndis.getTime() + el.FechaIndis.getTimezoneOffset() * 60 * 1000) : null;
					el.FechaDispo = el.FechaDispo ? new Date(el.FechaDispo.getTime() + el.FechaDispo.getTimezoneOffset() * 60 * 1000) : null;
					el.Potencia = that.floatFormatPotencia(el.Potencia);
					el.MontoPenalidad = that.floatFormat(el.MontoPenalidad);
					el.MontoRemunPerdida = that.floatFormat(el.MontoRemunPerdida);
					el.UXTValor = that.floatFormat(el.UXTValor);
					el.DIMA = that.floatFormat(el.DIMA);
					//Issue 28 - cambio formato tiempo, km y rest
					el.Tiempo = that.floatFormat(el.Tiempo);
					el.Rest = that.floatFormat(el.Rest);
					el.Supervision = that.floatFormat3(el.Supervision);
					el.Auth = el.Auth === "S" ? "Si" : "No";
					el.Ens = el.Ens === "S" ? "Si" : "No";
				});
				jsonModel.setProperty("/PenalidadesTransformadores", results);
				that._oTblTransformadores.bindRows("PenalidadData>/PenalidadesTransformadores");
				var pageModel = that.getView().getModel();
				pageModel.setProperty("/busy", false);
			});
		},

		loadEquiposReactivos: function (fechaDesde, fechaHasta) {
			var that = this;
			var filters = [new sap.ui.model.Filter({
				path: "Empresa",
				operator: sap.ui.model.FilterOperator.EQ,
				value1: this.society
			})];
			if (fechaDesde && fechaHasta) {
				filters.push(new sap.ui.model.Filter({
					path: "FechaIndis",
					operator: sap.ui.model.FilterOperator.GE,
					value1: fechaDesde
				}));
				filters.push(new sap.ui.model.Filter({
					path: "FechaDispo",
					operator: sap.ui.model.FilterOperator.LE,
					value1: fechaHasta
				}));
			} else if (fechaDesde) {
				filters.push(new sap.ui.model.Filter({
					path: "FechaIndis",
					operator: sap.ui.model.FilterOperator.GE,
					value1: fechaDesde
				}));
			} else if (fechaHasta) {
				filters.push(new sap.ui.model.Filter({
					path: "FechaDispo",
					operator: sap.ui.model.FilterOperator.LE,
					value1: fechaHasta
				}));
			}
			NovedadService.loadNovedadesReactivos(filters, function (res) {
				var component = FioriComponentHelper.getComponent();
				var jsonModel = component.byId("App").getModel("PenalidadData");
				var results = res.results;
				results.forEach(function (el) {
					el.Penalidad = PenalidadHelper.calcPenalidadEquipo(el);
					el.FechaIndis = el.FechaIndis ? new Date(el.FechaIndis.getTime() + el.FechaIndis.getTimezoneOffset() * 60 * 1000) : null;
					el.FechaDispo = el.FechaDispo ? new Date(el.FechaDispo.getTime() + el.FechaDispo.getTimezoneOffset() * 60 * 1000) : null;
					el.Potencia = that.floatFormatPotencia(el.Potencia);
					el.MontoPenalidad = that.floatFormat(el.MontoPenalidad);
					el.MontoRemunPerdida = that.floatFormat(el.MontoRemunPerdida);
					el.UXTValor = that.floatFormat(el.UXTValor);
					el.DIMA = that.floatFormat(el.DIMA);
					//Issue 28 - cambio formato tiempo, km y rest
					el.Tiempo = that.floatFormat(el.Tiempo);
					el.Rest = that.floatFormat(el.Rest);
					el.Supervision = that.floatFormat3(el.Supervision);
					el.Auth = el.Auth === "S" ? "Si" : "No";
				});
				jsonModel.setProperty("/PenalidadesEquipos", results);
				that._oTblEquiposReactivos.bindRows("PenalidadData>/PenalidadesEquipos");
				var pageModel = that.getView().getModel();
				pageModel.setProperty("/busy", false);
			});
		},

		loadConexiones: function (fechaDesde, fechaHasta) {
			var that = this;
			var filters = [new sap.ui.model.Filter({
				path: "Empresa",
				operator: sap.ui.model.FilterOperator.EQ,
				value1: this.society
			})];
			if (fechaDesde && fechaHasta) {
				filters.push(new sap.ui.model.Filter({
					path: "FechaIndis",
					operator: sap.ui.model.FilterOperator.GE,
					value1: fechaDesde
				}));
				filters.push(new sap.ui.model.Filter({
					path: "FechaDispo",
					operator: sap.ui.model.FilterOperator.LE,
					value1: fechaHasta
				}));
			} else if (fechaDesde) {
				filters.push(new sap.ui.model.Filter({
					path: "FechaIndis",
					operator: sap.ui.model.FilterOperator.GE,
					value1: fechaDesde
				}));
			} else if (fechaHasta) {
				filters.push(new sap.ui.model.Filter({
					path: "FechaDispo",
					operator: sap.ui.model.FilterOperator.LE,
					value1: fechaHasta
				}));
			}
			NovedadService.loadNovedadesConexiones(filters, function (res) {
				var component = FioriComponentHelper.getComponent();
				var jsonModel = component.byId("App").getModel("PenalidadData");
				var results = res.results;
				results.forEach(function (el) {
					el.Penalidad = PenalidadHelper.calcPenalidadConex(el);
					el.FechaIndis = el.FechaIndis ? new Date(el.FechaIndis.getTime() + el.FechaIndis.getTimezoneOffset() * 60 * 1000) : null;
					el.FechaDispo = el.FechaDispo ? new Date(el.FechaDispo.getTime() + el.FechaDispo.getTimezoneOffset() * 60 * 1000) : null;
					el.MontoPenalidad = that.floatFormat(el.MontoPenalidad);
					el.MontoRemunPerdida = that.floatFormat(el.MontoRemunPerdida);
					el.UXTValor = that.floatFormat(el.UXTValor);
					el.DIMA = that.floatFormat(el.DIMA);
					//Issue 28 - cambio formato tiempo, km y rest
					el.Tiempo = that.floatFormat(el.Tiempo);
					//el.Rest = that.floatFormat(el.Rest);
					el.Supervision = that.floatFormat3(el.Supervision);
					el.Auth = el.Auth === "S" ? "Si" : "No";
				});
				jsonModel.setProperty("/PenalidadesConexiones", results);
				that._oTblConexiones.bindRows("PenalidadData>/PenalidadesConexiones");
				var pageModel = that.getView().getModel();
				pageModel.setProperty("/busy", false);
			});
		},

		loadAutomatismos: function (oStartDate) {
			var that = this;
			let aFilters = [new sap.ui.model.Filter({
				path: "Empresa",
				operator: sap.ui.model.FilterOperator.EQ,
				value1: this.society
			})];
			if (oStartDate) {
				// aFilters.push(new sap.ui.model.Filter({
				// 	path: "Mesdeuso",
				// 	operator: sap.ui.model.FilterOperator.EQ,
				// 	value1: oStartDate.getMonth() < 9 ? "0" + (oStartDate.getMonth() + 1) : (oStartDate.getMonth() + 1).toString()
				// }));
				// aFilters.push(new sap.ui.model.Filter({
				// 	path: "Aniodeuso",
				// 	operator: sap.ui.model.FilterOperator.EQ,
				// 	value1: oStartDate.getFullYear().toString()
				// }));
				aFilters.push(new sap.ui.model.Filter({
					path: "Mesdeuso",
					operator: sap.ui.model.FilterOperator.EQ,
					value1: oStartDate.getMonth() < 9 ? "0" + (oStartDate.getMonth() + 1) : (oStartDate.getMonth() + 1).toString()
				}));
				aFilters.push(new sap.ui.model.Filter({
					path: "Aniodeuso",
					operator: sap.ui.model.FilterOperator.EQ,
					value1: oStartDate.getFullYear().toString()
				}));
				NovedadService.loadNovedadesAutomatismos(aFilters).then(oResponse => {
					let oComponent = FioriComponentHelper.getComponent();
					let oModel = oComponent.byId("App").getModel("PenalidadData");
					let aResults = oResponse.results;
					aResults.forEach(function (el) {
						el.CargoVariable = that.floatFormat(el.CargoVariable);
						el.Total = that.floatFormat(el.Total);
					});
					oModel.setProperty("/PenalidadesAutomatismos", aResults);
					this._oTblAutomatismos.bindRows("PenalidadData>/PenalidadesAutomatismos");
					let oViewModel = this.getView().getModel();
					oViewModel.setProperty("/busy", false);
				});
			}
		},

		changedTable: function (oEvent, tableName) {
			if (tableName === "lineasTable" || (oEvent && oEvent.getSource().getSelectedKey() === "lineasTable")) {
				this.loadLineas();
			} else if (tableName === "transformadoresTable" || (oEvent && oEvent.getSource().getSelectedKey() === "transformadoresTable")) {
				this.loadTransformadores();
			} else if (tableName === "equiposReactivosTable" || (oEvent && oEvent.getSource().getSelectedKey() === "equiposReactivosTable")) {
				this.loadEquiposReactivos();
			} else if (tableName === "conexionesTable" || (oEvent && oEvent.getSource().getSelectedKey() === "conexionesTable")) {
				this.loadConexiones();
			}
		},

		openCommentsDialog: function (object, property) {
			var that = this;
			if (!this.dialog) {
				this.dialog = new sap.m.Dialog({
					title: "Ver / Editar  Comentario",
					id: "oDialog",
					contentWidth: "60%",
					type: sap.m.DialogType.Standard,
					showHeader: true,
					buttons: [
						new sap.m.Button({
							icon: "sap-icon://save",
							iconFirst: true,
							text: "Guardar",
							tooltip: "{Guardar}",
							press: function () {
								var data = this.getParent().getModel("Main").getData();
								data.object[data.property] = data.comment;
								that.saveRows.add(data.object);
								var pageModel = that.getView().getModel();
								pageModel.setProperty("/saveMode", true);
								that.getView().getModel("PenalidadData").refresh();
								this.getParent().close();
							}
						}).addStyleClass("buttonInverted"),
						new sap.m.Button({
							icon: "sap-icon://inspect-down",
							text: "Cancelar",
							tooltip: "Cancelar",
							press: function () {
								this.getParent().close();
							}
						}).addStyleClass("buttonInverted")
					],
					content: [
						new sap.m.TextArea({
							value: "{Main>/comment}",
							width: "100%",
							rows: 10,
							maxLength: 128
						})
					]
				});
				this.dialog.setModel(new sap.ui.model.json.JSONModel({
					comment: object[property],
					object: object,
					property: property
				}), "Main");
				this.dialog.open();
			} else {
				this.dialog.setModel(new sap.ui.model.json.JSONModel({
					comment: object[property],
					object: object,
					property: property
				}), "Main");
				this.dialog.open();
			}
		},

		asientosPrevisionales: function () {
			let oFilters = this.getView().getModel("Filters").getData();
			if (oFilters.Desde && oFilters.Hasta) {
				this.getView().getModel().setProperty("/busy", true);
				AsientosService.marcarFlag(PREVISIONAL, oFilters.Desde, oFilters.Hasta, this.society).then((oResponse) => {
					this.getView().getModel().setProperty("/busy", false);
					MessageBoxHelper.showAlert("Asientos Previsionales", "Operación realizada correctamente");
				}, (oError) => {
					this.getView().getModel().setProperty("/busy", false);
					let sMsg = "";
					try {
						sMsg = JSON.parse(oError.response.body).error.message.value;
					} catch (e) {
						sMsg = "Ocurrió un error.";
					}
					MessageBoxHelper.showAlert("Error", sMsg);
				});
			} else {
				MessageBoxHelper.showAlert("Advertencia", "Seleccione las fecha desde y hasta para realizar esta operación");
			}
		},

		asientosDefinitivos: function () {
			var oFilters = this.getView().getModel("Filters").getData();
			if (oFilters.Desde && oFilters.Hasta) {
				this.getView().getModel().setProperty("/busy", true);
				AsientosService.marcarFlag(DEFINITIVO, oFilters.Desde, oFilters.Hasta, this.society).then((oResponse) => {
					this.getView().getModel().setProperty("/busy", false);
					MessageBoxHelper.showAlert("Asientos Definitivos", "Operación realizada correctamente");
				}, (oError) => {
					this.getView().getModel().setProperty("/busy", false);
					let sMsg = "";
					try {
						sMsg = JSON.parse(oError.response.body).error.message.value;
					} catch (e) {
						sMsg = "Ocurrió un error.";
					}
					MessageBoxHelper.showAlert("Error", sMsg);
				});
			} else {
				MessageBoxHelper.showAlert("Advertencia", "Seleccione las fecha desde y hasta para realizar esta operación");
			}
		},

		confirmarPrevisional: function () {
			var oFilters = this.getView().getModel("Filters").getData();
			if (oFilters.Desde && oFilters.Hasta) {
				this.getView().getModel().setProperty("/busy", true);
				AsientosService.marcarFlag(CONFIRMAR_PREVISIONAL, oFilters.Desde, oFilters.Hasta, this.society).then((oResponse) => {
					this.getView().getModel().setProperty("/busy", false);
					MessageBoxHelper.showAlert("Calculo Previsional", "Operación realizada correctamente");
					this.search();
				}, (oError) => {
					this.getView().getModel().setProperty("/busy", false);
					let sMsg = "";
					try {
						sMsg = JSON.parse(oError.response.body).error.message.value;
					} catch (e) {
						sMsg = "Ocurrió un error.";
					}
					MessageBoxHelper.showAlert("Error", sMsg);
				});
			} else {
				MessageBoxHelper.showAlert("Advertencia", "Seleccione las fecha desde y hasta para realizar esta operación");
			}
		},

		confirmarDefinitivo: function () {
			var oFilters = this.getView().getModel("Filters").getData();
			if (oFilters.Desde && oFilters.Hasta) {
				this.getView().getModel().setProperty("/busy", true);
				AsientosService.marcarFlag(CONFIRMAR_DEFINITIVO, oFilters.Desde, oFilters.Hasta, this.society).then((oResponse) => {
					this.getView().getModel().setProperty("/busy", false);
					MessageBoxHelper.showAlert("Confirmación GDM Cammesa", "Operación realizada correctamente");
				}, (oError) => {
					this.getView().getModel().setProperty("/busy", false);
					let sMsg = "";
					try {
						sMsg = JSON.parse(oError.response.body).error.message.value;
					} catch (e) {
						sMsg = "Ocurrió un error.";
					}
					MessageBoxHelper.showAlert("Error", sMsg);
				});
			} else {
				MessageBoxHelper.showAlert("Advertencia", "Seleccione las fecha desde y hasta para realizar esta operación");
			}
		},
		onOpenFilterDialog: function () {
			if (!this._oFilterDialog) {
				this._oFilterDialog = sap.ui.jsfragment("Transener.Operaciones.Penalidades.views.Main.Fragments.FilterDialog", this);
				this.getView().addDependent(this._oFilterDialog);
			}

			// Crear modelo si no existe
			if (!this.getView().getModel("filterModel")) {
				var oFilterData = {};
				this.getView().setModel(new sap.ui.model.json.JSONModel(oFilterData), "filterModel");
			}

			this._oFilterDialog.open();
		},

		onFilterDialogCancel: function () {
			this._oFilterDialog.close();
		},

		onApplyFilters: function () {
			const oFilterModel = this.getView().getModel("filterModel");
			const oData = oFilterModel.getData();

			const mCampos = {
				Stand: "Stand",
				IdNovedad: "IdNovedad",
				IdCamessa: "Id_Cammesa",
				Tplnr: "Tplnr",
				Longitud: "Longitud",
				Clpenaliza: "Clpenaliza",
				Tiempo: "Tiempo",
				Tysal: "Tysal",
				Auth: "Auth",
				MontoPenalidad: "MontoPenalidad",
				ManualPena: "ManualPena",
				MontoRemunPerdida: "MontoRemunPerdida",
				ManualPerd: "ManualPerd",
				Observ: "Observ",
				UXT: "UXT",
				Terceros: "Terceros",
				Nemo: "Nemo",                  // <-- MultiComboBox
				Region: "Region",
				Incendio: "Incendio",
				DescTf: "DescTf",
				Forzada: "Forzada",
				Tension: "Tension",
				Rest: "Rest",
				Rd: "Rd",
				UXTValor: "UXTValor",
				DIMA: "DIMA",
				Calculo_Supervision: "Calculo_Supervision"
			};

			const aFilters = [];

			Object.keys(mCampos).forEach(key => {
				let value = oData[key];

				// Normalización booleana para campos booleanos (cuando vienen como string)
				if (["ManualPena", "ManualPerd", "UXT", "Incendio", "DescTf", "Forzada"].includes(key)) {
					if (value === "true") value = true;
					else if (value === "false") value = false;
					else if (value === "" || value === null || value === undefined) value = undefined; // sin filtro
				}

				// Si es array (MultiComboBox como Nemo)
				if (Array.isArray(value)) {
					const aVals = value.filter(v => v !== "" && v !== null && v !== undefined);
					if (aVals.length > 0) {
						// Grupo OR para el mismo campo
						const orGroup = new sap.ui.model.Filter({
							filters: aVals.map(v => new sap.ui.model.Filter(mCampos[key], sap.ui.model.FilterOperator.EQ, v)),
							and: false
						});
						aFilters.push(orGroup);
					}
					return; // seguimos con el siguiente campo
				}

				// Valores simples (string, number, boolean)
				if (value !== null && value !== undefined && value !== "") {
					let sOperator = sap.ui.model.FilterOperator.EQ;

					// Si es Observ → usar Contains
					if (key === "Observ") {
						sOperator = sap.ui.model.FilterOperator.Contains;
					}

					aFilters.push(new sap.ui.model.Filter(mCampos[key], sOperator, value));
				}
			});

			const aTables = [
				{ fragmentId: "TblLineas", tableId: "lineasTable" },
				{ fragmentId: "TblTransformadores", tableId: "transformadoresTable" },
				{ fragmentId: "TblEquiposReactivos", tableId: "equiposReactivosTable" },
				{ fragmentId: "TblConexiones", tableId: "conexionesTable" },
				{ fragmentId: "TblAutomatismos", tableId: "automatismosTable" }
			];

			// AND global entre los diferentes campos
			const oCombined = aFilters.length > 0 ? new sap.ui.model.Filter(aFilters, true) : [];

			aTables.forEach(table => {
				const oTable = sap.ui.core.Fragment.byId(table.fragmentId, table.tableId);
				const oBinding = oTable && oTable.getBinding("rows");
				if (oBinding) {
					oBinding.filter(oCombined);
				}
			});

			oFilterModel.refresh(true);
			this._oFilterDialog.close();
		},


		onFilterDialogClose: function () {
			// Opcional: limpiar inputs o lo que necesites
		},
		onClearFilters: function () {
			const oFilterModel = this.getView().getModel("filterModel");
			oFilterModel.setData({});

			const aTables = [
				{ fragmentId: "TblLineas", tableId: "lineasTable" },
				{ fragmentId: "TblTransformadores", tableId: "transformadoresTable" },
				{ fragmentId: "TblEquiposReactivos", tableId: "equiposReactivosTable" },
				{ fragmentId: "TblConexiones", tableId: "conexionesTable" },
				{ fragmentId: "TblAutomatismos", tableId: "automatismosTable" }
			];

			aTables.forEach(table => {
				const oTable = sap.ui.core.Fragment.byId(table.fragmentId, table.tableId);
				const oBinding = oTable?.getBinding("rows");
				if (oBinding) {
					oBinding.filter([]);
				}
			});
		}
		,
		hasActiveFilters: function (oFilterData) {
			if (!oFilterData) {
				return false;
			}

			return Object.values(oFilterData).some(function (v) {
				return v !== null && v !== undefined && v !== "";
			});
		},
		applyFiltersToTables: function (aTableRefs, aFilters) {
			const oFilter = aFilters.length > 0 ? new sap.ui.model.Filter(aFilters, true) : [];

			aTableRefs.forEach(({ fragmentId, tableId }) => {
				const oTable = sap.ui.core.Fragment.byId(fragmentId, tableId);
				if (oTable) {
					const oBinding = oTable.getBinding("rows");
					if (oBinding) {
						oBinding.filter(oFilter);
					}
				}
			});
		}, loadNemos: function () {
			let aFilters = [];

			aFilters.push(new Filter("Empresa", sap.ui.model.FilterOperator.EQ, this.society));
			oDataServices.getModel().read("/NemoSet", {
				filters: aFilters,
				success: function (data) {
					ModelHelper.getModel(this.getOwnerComponent(), 'NemoSet').setData(data.results)
				}.bind(this),
				error: function (err) {
					MessageToast.show("Error:" + err);
				}.bind(this)
			});
		},
		formatInputAsFloatEU: function (oEvent) {
			const oInput = oEvent.getSource();
			let sValue = oInput.getValue();

			// Quitar puntos (agrupadores de miles) y reemplazar coma por punto (para parsear)
			let sClean = sValue.replace(/\./g, "").replace(",", ".");
			let fValue = parseFloat(sClean);

			if (isNaN(fValue)) return;

			// Formatear con estilo europeo
			const oFloatFormatter = sap.ui.core.format.NumberFormat.getFloatInstance({
				groupingEnabled: true,
				groupingSeparator: ".",
				decimalSeparator: ",",
				minFractionDigits: 2,
				maxFractionDigits: 2
			});

			const sFormatted = oFloatFormatter.format(fValue);

			oInput.setValue(sFormatted);
		},
		formatInputAsFloatEU3: function (oEvent) {
			const oInput = oEvent.getSource();
			let sValue = oInput.getValue();

			// Quitar puntos (agrupadores de miles) y reemplazar coma por punto (para parsear)
			let sClean = sValue.replace(/\./g, "").replace(",", ".");
			let fValue = parseFloat(sClean);

			if (isNaN(fValue)) return;

			// Formatear con 3 decimales estilo europeo
			const oFloatFormatter = sap.ui.core.format.NumberFormat.getFloatInstance({
				groupingEnabled: true,
				groupingSeparator: ".",
				decimalSeparator: ",",
				minFractionDigits: 3,
				maxFractionDigits: 3
			});

			const sFormatted = oFloatFormatter.format(fValue);

			oInput.setValue(sFormatted);
		}



	});
});
