sap.ui.jsview("Transener.Operaciones.Penalidades.views.Main.Main", {

    getControllerName: function () {
        return "Transener.Operaciones.Penalidades.views.Main.Main";
    },

    createContent: function (oController) {
        return new sap.m.Page({
            showHeader: false,
            backgroundDesign: sap.m.PageBackgroundDesign.Solid,
            busy: "{/busy}",
             floatingFooter: true,  
            content: [
                // Search form
                new sap.ui.layout.VerticalLayout({
                    width: "100%",
                    content: [
                        new sap.ui.layout.Grid({
                            defaultSpan: "XL2 L2 M4 S12",
                            content: [
                                new sap.m.VBox({
                                    items: [
                                        new sap.m.Label({
                                            text: "{i18n>Desde}:"
                                        }),
                                        new sap.m.DatePicker({
                                            displayFormat: "dd/MM/yyyy",
                                            dateValue: "{Filters>/Desde}"
                                        })
                                    ]
                                }),
                                new sap.m.VBox({
                                    items: [
                                        new sap.m.Label({
                                            text: "{i18n>Hasta}:"
                                        }),
                                        new sap.m.DatePicker({
                                            displayFormat: "dd/MM/yyyy",
                                            dateValue: "{Filters>/Hasta}"
                                        })
                                    ]
                                }),
                                new sap.m.VBox({
                                    items: [
                                        new sap.m.Label({
                                            text: ""
                                        }),
                                        new sap.m.Button({
                                            text: "{i18n>Buscar}",
                                            tooltip: "{i18n>Buscar}",
                                            icon: "sap-icon://search",
                                            iconFirst: true,
                                            type: "Emphasized",
                                            press: [oController.search, oController]
                                        })
                                    ]
                                }),
                                new sap.m.VBox({
                                    items: [
                                        new sap.m.Label({
                                            text: ""
                                        }),
                                        new sap.m.Button({
                                            text: "{i18n>AdvancedFilter}",
                                            tooltip: "{i18n>AdvancedFilter}",
                                            icon: "sap-icon://filter",
                                            iconFirst: true,
                                            type: "Emphasized",
                                            press: [oController.onOpenFilterDialog, oController]
                                        }), new sap.m.Button({
                                            text: "{i18n>ClearFilter}",
                                            tooltip: "{i18n>ClearFilter}",
                                            icon: "sap-icon://decline",
                                            type: "Reject",
                                            press: [oController.onClearFilters, oController],
                                            visible: {
                                                path: "filterModel>/",
                                                formatter: oController.hasActiveFilters
                                            }
                                        })
                                    ]
                                }),
                                new sap.m.VBox({
                                    layoutData: new sap.ui.layout.GridData({
                                        span: "XL2 L2 M4 S12",
                                        hAlign: "End"
                                    }),
                                    items: [
                                        new sap.m.Label({ text: "" }),
                                        new sap.m.Text({
                                            text: "V{appCurrentInfo>/version}",
                                            textAlign: "End"
                                        }).addStyleClass("sapUiTinyMarginEnd")
                                    ]
                                })
                            ]
                        }).addStyleClass("sapUiSmallMarginBeginEnd sapUiSmallMarginTopBottom")
                    ]
                }),
                // Toolbar
                new sap.m.OverflowToolbar({
                    content: [
                        new sap.m.Button({
                            icon: "sap-icon://edit",
                            type: "Emphasized",
                            iconFirst: true,
                            text: "{i18n>EditMode}",
                            tooltip: "{i18n>EditMode}",
                            visible: "{= !${/editMode}}",
                            press: [oController.onEditTable, oController]
                        }),
                        new sap.m.Button({
                            icon: "sap-icon://save",
                            type: sap.m.ButtonType.Emphasized,
                            iconFirst: true,
                            text: "{i18n>Guardar}",
                            tooltip: "{i18n>Guardar}",
                            visible: "{=${/saveMode} || ${/editMode}}",
                            press: [oController.onSaveTable, oController]
                        }),
                        new sap.m.Button({
                            icon: "sap-icon://request",
                            iconFirst: true,
                            text: "{i18n>CloseEditMode}",
                            tooltip: "{i18n>CloseEditMode}",
                            visible: "{/editMode}",
                            type: "Reject",
                            press: [oController.onCancelTable, oController]
                        }),

                        new sap.m.ToolbarSpacer({}),
                        new sap.m.Button({
                            icon: "sap-icon://download",
                            iconFirst: true,
                            type: "Default",
                            text: "{i18n>Descargar}",
                            tooltip: "{i18n>Descargar}",
                            press: [oController.onDownloadExcelTwo, oController]
                        }),
                        new sap.m.Button({
                            icon: "sap-icon://download",
                            iconFirst: true,
                            text: "Asientos Previsionales",
                            press: [oController.asientosPrevisionales, oController]
                        }),
                        new sap.m.Button({
                            icon: "sap-icon://download",
                            iconFirst: true,
                            text: "Asientos Definitivos .",
                            visible: true,
                            press: [oController.asientosDefinitivos, oController]
                        }),
                        new sap.m.Button({
                            icon: "sap-icon://download",
                            iconFirst: true,
                            text: "Calcular",
                            press: [oController.confirmarPrevisional, oController]
                        }),
                        new sap.m.Button({
                            icon: "sap-icon://download",
                            iconFirst: true,
                            visible: true,
                            text: "Confirmar GDM Cammesa",
                            press: [oController.confirmarDefinitivo, oController]
                        })
                    ]
                }),
                // IconTab
                new sap.m.IconTabBar({
                    stretchContentHeight: true,
                    expandable: false,
                    select: [oController.onSelectedBarTabIcon, oController],
                    items: [
                        new sap.m.IconTabFilter({
                            text: "Línea",
                            icon: "sap-icon://line-charts",
                            key: "lineasTable",
                            design: "Horizontal",
                            content: [
                                sap.ui.jsfragment("TblLineas", "Transener.Operaciones.Penalidades.views.Main.Fragments.TblLineas", oController)
                            ]
                        }),
                        new sap.m.IconTabFilter({
                            text: "Transformadores",
                            icon: "sap-icon://it-system",
                            key: "transformadoresTable",
                            design: "Horizontal",
                            content: [
                                sap.ui.jsfragment("TblTransformadores", "Transener.Operaciones.Penalidades.views.Main.Fragments.TblTransformadores", oController)
                            ]
                        }),
                        new sap.m.IconTabFilter({
                            text: "Equipo Reactivo",
                            icon: "sap-icon://machine",
                            key: "equiposReactivosTable",
                            design: "Horizontal",
                            content: [
                                sap.ui.jsfragment("TblEquiposReactivos", "Transener.Operaciones.Penalidades.views.Main.Fragments.TblEquiposReactivos", oController)
                            ]
                        }),
                        new sap.m.IconTabFilter({
                            text: "Conexiones",
                            icon: "sap-icon://connected",
                            key: "conexionesTable",
                            design: "Horizontal",
                            content: [
                                sap.ui.jsfragment("TblConexiones", "Transener.Operaciones.Penalidades.views.Main.Fragments.TblConexiones", oController)
                            ]
                        }),
                        new sap.m.IconTabFilter({
                            text: "Automatismos",
                            icon: "sap-icon://developer-settings",
                            key: "automatismosTable",
                            design: "Horizontal",
                            content: [
                                sap.ui.jsfragment("TblAutomatismos", "Transener.Operaciones.Penalidades.views.Main.Fragments.TblAutomatismos", oController)
                            ]
                        })
                    ]
                })
            ],
                   footer: new sap.m.OverflowToolbar({
  // opcional: que “flote” sobre el contenido
  visible: false, // ocultamos la barra de versión para PRD sin eliminarla
  design: sap.m.ToolbarDesign.Transparent,
  content: [
    new sap.m.ToolbarSpacer(),
    new sap.m.Text({ text: "V{appCurrentInfo>/version}" })
  ]
})
        });
    }
});
