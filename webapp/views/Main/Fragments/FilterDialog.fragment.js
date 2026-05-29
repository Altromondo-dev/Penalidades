sap.ui.jsfragment("Transener.Operaciones.Penalidades.views.Main.Fragments.FilterDialog", {
  createContent: function (oController) {
    return new sap.m.Dialog({
      id: this.createId("filterDialog"),
      title: "Filtros Avanzados",
      stretchOnPhone: true,
      contentWidth: "900px",
      contentHeight: "auto",
      afterClose: [oController.onFilterDialogClose, oController],

      content: [
        new sap.ui.layout.form.Form({
          editable: true,
          layout: new sap.ui.layout.form.ResponsiveGridLayout({
            labelSpanL: 3,
            labelSpanM: 3,
            labelSpanS: 12,
            emptySpanL: 1,
            emptySpanM: 1,
            columnsL: 2,
            columnsM: 2,
            breakpointL: 800,
            breakpointM: 600
          }),
          formContainers: [
            new sap.ui.layout.form.FormContainer({
              formElements: [
                new sap.ui.layout.form.FormElement({
                  label: "Id Novedad",
                  fields: [new sap.m.Input({ value: "{filterModel>/IdNovedad}", placeholder: "Ingrese Id Novedad" })]
                }),
                new sap.ui.layout.form.FormElement({
                  label: "Id PagoTran",
                  fields: [new sap.m.Input({ value: "{filterModel>/IdCamessa}", placeholder: "Ingrese Id PagoTran" })]
                }),
                new sap.ui.layout.form.FormElement({
                  label: "Estacion",
                  fields: [new sap.m.Input({ value: "{filterModel>/Stand}", placeholder: "Ingrese Estacion" })]
                }),
                new sap.ui.layout.form.FormElement({
                  label: "Equipo",
                  fields: [new sap.m.Input({ value: "{filterModel>/Tplnr}", placeholder: "Ingrese Equipo" })]
                }),
                new sap.ui.layout.form.FormElement({
                  label: "Observ",
                  fields: [new sap.m.Input({ value: "{filterModel>/Observ}", placeholder: "Ingrese observacion" })]
                }),
                new sap.ui.layout.form.FormElement({
                  label: "Categoría",
                  fields: [
                    new sap.m.ComboBox({
                      placeholder: "Seleccione categoría",
                      selectedKey: "{filterModel>/Clpenaliza}",
                      items: [
                        new sap.ui.core.Item({ key: "A", text: "A" }),
                        new sap.ui.core.Item({ key: "B", text: "B" }),
                        new sap.ui.core.Item({ key: "C", text: "C" })
                      ]
                    })
                  ]
                })
                ,
                // new sap.ui.layout.form.FormElement({
                //   label: "Fecha Desde",
                //   fields: [new sap.m.DatePicker({
                //     value: "{filterModel>/FechaIndis}",
                //     displayFormat: "dd/MM/yyyy",
                //     valueFormat: "yyyy-MM-ddTHH:mm:ss"
                //   })]
                // }),
                // new sap.ui.layout.form.FormElement({
                //   label: "Fecha Hasta",
                //   fields: [new sap.m.DatePicker({
                //     value: "{filterModel>/FechaDispo}",
                //     displayFormat: "dd/MM/yyyy",
                //     valueFormat: "yyyy-MM-ddTHH:mm:ss"
                //   })]
                // }),
                new sap.ui.layout.form.FormElement({
                  label: "Autorizada",
                  fields: [
                    new sap.m.ComboBox({
                      placeholder: "Seleccione opción",
                      selectedKey: "{filterModel>/Auth}",
                      items: [
                        new sap.ui.core.Item({ key: "Si", text: "Si" }),
                        new sap.ui.core.Item({ key: "No", text: "No" })
                      ]
                    })
                  ]
                }),
                new sap.ui.layout.form.FormElement({
                  label: "No UXT",
                  fields: [
                    new sap.m.ComboBox({
                      placeholder: "Seleccione opción",
                      selectedKey: "{filterModel>/UXT}",
                      items: [
                        new sap.ui.core.Item({ key: "true", text: "Si" }),
                        new sap.ui.core.Item({ key: "false", text: "No" })
                      ]
                    })
                  ]
                }),
                new sap.ui.layout.form.FormElement({
                  label: "Incendio",
                  fields: [
                    new sap.m.ComboBox({
                      placeholder: "Seleccione opción",
                      selectedKey: "{filterModel>/Incendio}",
                      items: [
                        new sap.ui.core.Item({ key: "true", text: "Si" }),
                        new sap.ui.core.Item({ key: "false", text: "No" })
                      ]
                    })
                  ]
                }),
                new sap.ui.layout.form.FormElement({
                  label: "Descuenta TF",
                  fields: [
                    new sap.m.ComboBox({
                      placeholder: "Seleccione opción",
                      selectedKey: "{filterModel>/DescTf}",
                      items: [
                        new sap.ui.core.Item({ key: "true", text: "Si" }),
                        new sap.ui.core.Item({ key: "false", text: "No" })
                      ]
                    })
                  ]
                }),
                new sap.ui.layout.form.FormElement({
                  label: "Fuerza Mayor",
                  fields: [
                    new sap.m.ComboBox({
                      placeholder: "Seleccione opción",
                      selectedKey: "{filterModel>/Forzada}",
                      items: [
                        new sap.ui.core.Item({ key: "true", text: "Si" }),
                        new sap.ui.core.Item({ key: "false", text: "No" })
                      ]
                    })
                  ]
                }),
              
                            
                new sap.ui.layout.form.FormElement({
                  label: "Región",
                  fields: [
                    new sap.m.ComboBox({
                      placeholder: "Seleccione región",
                      selectedKey: "{filterModel>/Region}",
                      items: [
                        new sap.ui.core.Item({ key: "", text: "Seleccione..." }),
                        new sap.ui.core.Item({ key: "M", text: "M" }),
                        new sap.ui.core.Item({ key: "S", text: "S" }),
                        new sap.ui.core.Item({ key: "N", text: "N" })
                      ]
                    })
                  ]
                }),
                
                new sap.ui.layout.form.FormElement({
                  label: "Tipo Salida",
                  fields: [ new sap.m.ComboBox({
                    placeholder: "Seleccione Salida",
                    selectedKey: "{filterModel>/Tysal}",
                    items: [
                      new sap.ui.core.Item({ key: "", text: "Seleccione..." }),
                      new sap.ui.core.Item({ key: "P", text: "P" }),
                      new sap.ui.core.Item({ key: "F", text: "F" }),
                      new sap.ui.core.Item({ key: "R", text: "R" })
                    ]
                  })]
                }),
                new sap.ui.layout.form.FormElement({
                  label: "Nemo",
                  fields: [
                    new sap.m.MultiComboBox({
                      width: "100%",
                      placeholder: "Seleccione un NEMO",
                      selectedKeys: "{path:'filterModel>/Nemo', mode:'TwoWay'}",
                      items: {
                        path: "NemoSet>/",
                        template: new sap.ui.core.Item({
                          key: "{NemoSet>NemoId}",
                          text: "{NemoSet>NemoId}"
                        })
                      },
    
                      editable: true,
                      showSecondaryValues: false
                    })
                  ]
                })
,                
              
                new sap.ui.layout.form.FormElement({
                  label: "Tensión",
                  fields: [new sap.m.Input({ value: "{filterModel>/Tension}", placeholder: "Ingrese tensión" })]
                })
              ]
            })
          ]
        }).addStyleClass("sapUiSmallMargin")
      ],

      buttons: [
        new sap.m.Button({
          text: "Cancelar",
          press: [oController.onFilterDialogCancel, oController]
        }),
        new sap.m.Button({
          text: "Aplicar Filtros",
          type: sap.m.ButtonType.Emphasized,
          press: [oController.onApplyFilters, oController]
        })
      ]
    });
  }
});
