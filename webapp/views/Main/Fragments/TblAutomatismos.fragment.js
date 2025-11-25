sap.ui.jsfragment("Transener.Operaciones.Penalidades.views.Main.Fragments.TblAutomatismos", {
    createContent: function (oController) {
        return new sap.ui.table.Table({
            visibleRowCount: 10,
            visibleRowCountMode: sap.ui.table.VisibleRowCountMode.Interactive,
            id: this.createId("automatismosTable"),
            busy: "{/busy}",
            busyIndicatorDelay: 0,
            selectionMode: sap.ui.table.SelectionMode.None,
            alternateRowColors: true,
            columns: [
                oController.createTextColumn("Empresa", sap.m.Input, "value", "automatismosTable", {}),
                oController.createTextColumn("CodAuto", sap.m.Input, "value", "automatismosTable", {
                    text: {
                        text: {
                            parts: ["PenalidadData>CodAuto"],
                            formatter: oController.formatAutoName
                        },
                        column: {
                            width: "250px"
                        }
                    }
                }),
                oController.createTextColumn("AnioDeUso", sap.m.Input, "value", "automatismosTable", {
                    text: {
                        text: {
                            parts: ["PenalidadData>Mesdeuso", "PenalidadData>Aniodeuso"],
                            formatter: oController.formatAnioMes
                        }
                    },
                    column: {
                        label: "Mes/Año de uso"
                    }
                }),
                oController.createColumn("CargoVariable", sap.m.Input, "value", "automatismosTable", {
                    input: {
                        width: "100%"
                    }
                }),
                oController.createColumn("Formula", sap.m.Input, "value", "automatismosTable", {
                    input: {
                        width: "100%"
                    },
                    column: {
                        width: "500px"
                    }
                }),
                oController.createColumn("Total", sap.m.Input, "value", "automatismosTable", {
                    input: {
                        width: "100%"
                    }
                })
            ]
        });
    }
});