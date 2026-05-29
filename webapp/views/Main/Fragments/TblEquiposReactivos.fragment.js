sap.ui.jsfragment("Transener.Operaciones.Penalidades.views.Main.Fragments.TblEquiposReactivos", {
	createContent: function (oController) {
		return new sap.ui.table.Table({
			visibleRowCount: 10,
			visibleRowCountMode: sap.ui.table.VisibleRowCountMode.Interactive,
			id: this.createId("equiposReactivosTable"),
			busy: "{/busy}",
			busyIndicatorDelay: 0,
			selectionMode: sap.ui.table.SelectionMode.None,
			alternateRowColors: true,
			columns: [
				oController.createColumn("IdNovedad", sap.m.Input, "value", "equiposReactivosTable", {
					input: {
						width: "100%"
					},
					column: {
						label: "Id"
					}
				}),
				oController.createTextColumn("Id_Cammesa", sap.m.Input, "value", "equiposReactivosTable", {
					input: {
						width: "100%"
					},
					column: {
						label: "Id PagoTran"
					}
				}),
				oController.createColumn("Tplnr", sap.m.Input, "value", "equiposReactivosTable", {
					input: {
						width: "100%"
					},
					column: {
						label: "{i18n>Equipo}"
					}
				}),
				oController.createColumn("Stand", sap.m.Input, "value", "equiposReactivosTable", {
					input: {
						width: "100%"
					},
					column: {
						label: "{i18n>Estacion}"
					}
				}),
				oController.createColumn("Potencia", sap.m.Input, "value", "equiposReactivosTable", {
					class: {
						width: "100%",
						change: oController.formatInputAsFloatEU.bind(oController)
					}
				}),
				oController.createColumn("FechaIndis", sap.m.DateTimePicker, "dateValue", "equiposReactivosTable", {
					input: {
						valueFormat: "dd/MM/yyyy HH:mm",
						displayFormat: "dd/MM/yyyy HH:mm",
						showSecond: false,
						timeFormat: "HH:mm"
					},
					text: {
						text: {
							path: "PenalidadData>FechaIndis",
							formatter: oController.formateDateText
						}
					},
					column: {
						label: "{i18n>FS}",
						width: "160px"
					}
				}),
				oController.createColumn("FechaDispo", sap.m.DateTimePicker, "dateValue", "equiposReactivosTable", {
					input: {
						valueFormat: "dd/MM/yyyy HH:mm",
						displayFormat: "dd/MM/yyyy HH:mm",
						showSecond: false,
						timeFormat: "HH:mm"
					},
					text: {
						text: {
							path: "PenalidadData>FechaDispo",
							formatter: oController.formateDateText
						}
					},
					column: {
						label: "{i18n>ES}",
						width: "160px"
					}
				}),
				oController.createTextColumn("Tiempo", sap.m.Input, "value", "equiposReactivosTable", {
					class: {
						width: "100%",
						change: oController.formatInputAsFloatEU.bind(oController)
					}
				}),
				oController.createColumn("Tysal", sap.m.Input, "value", "equiposReactivosTable", {
					input: {
						width: "100%"
					},
					column: {
						label: "{i18n>TipoSal}"
					}
				}),
				oController.createColumn("Auth", sap.m.Input, "value", "equiposReactivosTable", {
					input: {
						width: "100%"
					},
					column: {
						label: "{i18n>Autorizacion}"
					}
				}),
				oController.createColumn("MontoPenalidad", sap.m.Input, "value", "equiposReactivosTable", {
					class: {
						width: "100%",
						change: oController.formatInputAsFloatEU.bind(oController)
					},
					text: {
						text: {
							path: "PenalidadData>MontoPenalidad"
						}
					}
				}),
				oController.createColumn("ManualPena", sap.m.CheckBox, "selected", "equiposReactivosTable", {
					input: {
						width: "100%"
					},
					text: {
						text: "{= ${PenalidadData>ManualPena} ? 'Si' : 'No'}"
					}
				}),
				oController.createColumn("MontoRemunPerdida", sap.m.Input, "value", "equiposReactivosTable", {
					class: {
						width: "100%",
						change: oController.formatInputAsFloatEU.bind(oController)
					},
					text: {
						text: {
							path: "PenalidadData>MontoRemunPerdida"
						}
					}
				}),
				oController.createColumn("Supervision", sap.m.Input, "value", "equiposReactivosTable", {
					input: {
						width: "100%",
						change: oController.formatInputAsFloatEU3.bind(oController)
					},
					text: {
						text: {
							path: "PenalidadData>Supervision",
							formatter: oController.floatFormat3
						}
					},
					column: {
						label: "Supervision"
					}
				}),
				oController.createColumn("ManualPerd", sap.m.CheckBox, "selected", "equiposReactivosTable", {
					input: {
						width: "100%"
					},
					text: {
						text: "{= ${PenalidadData>ManualPerd} ? 'Si' : 'No'}"
					}
				}),
				oController.createColumn("Observ", sap.m.Text, "text", "conexionesTable", {
					column: {
						label: "{i18n>Observaciones}",
						width: "250px"
					},
					text: {
						text: "{PenalidadData>Observ}",
						wrapping: false,
						tooltip: "{PenalidadData>Observ}" // <-- muestra todo el contenido al pasar el mouse
					}
				}),
				
				oController.createColumn("Terceros", sap.m.Input, "value", "equiposReactivosTable", {
					input: {
						width: "100%"
					}
				}),
				oController.createColumn("Nemo", sap.m.Input, "value", "equiposReactivosTable", {
					input: {
						width: "100%"
					}
				}),
				oController.createColumn("Region", sap.m.Input, "value", "equiposReactivosTable", {
					input: {
						width: "100%"
					}
				}),
				oController.createColumn("DescTf", sap.m.CheckBox, "selected", "equiposReactivosTable", {
					input: {
						width: "100%"
					},
					text: {
						text: "{= ${PenalidadData>DescTf} ? 'Si' : 'No'}"
					},
					column: {
						label: "{i18n>DescuentaTF}"
					}
				}),
				// oController.createColumn("CodTipo", sap.m.Select, "selectedKey", "equiposReactivosTable", {
				// 	input: {
				// 		width: "100%",
				// 		layoutData: new sap.m.FlexItemData({
				// 			growFactor: 1
				// 		}),
				// 		items: {
				// 			path: "TiposSet>/TiposSet",
				// 			template: new sap.ui.core.Item({
				// 				key: "{TiposSet>CodigoTipo}",
				// 				text: "{TiposSet>DescTipo}"
				// 			})
				// 		}
				// 	},
				// 	text: {
				// 		text: {
				// 			parts: ["PenalidadData>CodigoTipo", "TiposSet>/TiposSet"],
				// 			formatter: oController.getDescFromSet("Tipo")
				// 		}
				// 	}
				// }),
				oController.createTextColumn("Forzada", sap.m.CheckBox, "selected", "equiposReactivosTable", {
					input: {
						width: "100%"
					},
					text: {
						text: "{= ${PenalidadData>Forzada} ? 'Si' : 'No'}"
					},
					column: {
						label: "Fuerza Mayor"
					}
				}),
				oController.createColumn("Rest", sap.m.Input, "value", "equiposReactivosTable", {
					class: {
						width: "100%",
						change: oController.formatInputAsFloatEU.bind(oController)
					}
				}),
				oController.createColumn("UXT", sap.m.CheckBox, "selected", "equiposReactivosTable", {
					input: {
						width: "100%"
					},
					text: {
						text: "{= ${PenalidadData>UXT} ? 'Si' : 'No'}"
					},
					column: {
						label: "No UXT"
					}
				}),
				oController.createColumn("UXTValor", sap.m.Input, "value", "equiposReactivosTable", {
					class: {
						width: "100%",
						change: oController.formatInputAsFloatEU.bind(oController)
					},
					text: {
						text: {
							path: "PenalidadData>UXTValor"
						}
					},
					column: {
						label: "UXT Valor"
					}
				}),
				oController.createColumn("DIMA", sap.m.Input, "value", "equiposReactivosTable", {
					class: {
						width: "100%",
						change: oController.formatInputAsFloatEU.bind(oController)
					},
					text: {
						text: {
							path: "PenalidadData>DIMA"
						}
					},
					column: {
						label: "Incremento DIMA"
					}
				}),
				oController.createColumn("Incendio", sap.m.CheckBox, "selected", "equiposReactivosTable", {
					input: {
						width: "100%"
					},
					text: {
						text: "{= ${PenalidadData>Incendio} ? 'Si' : 'No'}"
					},
					column: {
						label: "Incendio"
					}
				}),
				oController.createColumn("Calculo_Supervision", sap.m.CheckBox, "selected", "equiposReactivosTable", {
					input: {
						width: "100%"
					},
					text: {
						text: "{= ${PenalidadData>Calculo_Supervision} ? 'Si' : 'No'}"
					},
					column: {
						label: "Calculo de Supervision TTII"
					}
				})
			]
		});
	}
});
