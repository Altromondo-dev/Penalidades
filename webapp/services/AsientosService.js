//TODO fix constants in another file
const PREVISIONAL = 1;
const CONFIRMAR_PREVISIONAL = 2;
const DEFINITIVO = 3;
const CONFIRMAR_DEFINITIVO = 4;

sap.ui.define([
    "Transener/Operaciones/Penalidades/services/oDataServices"
], function (oDataServices) {

    "use strict";

    return {

        entitySet: "/RegistroAsientosSet",

        marcarFlag: function (iTipoFlag, oStartDate, oEndDate, sEmpresa) {
            return new Promise((resolve, reject) => {
                let oEntry = {
                    FechaDesde: oStartDate,
                    FechaHasta: oEndDate,
                    Empresa: sEmpresa,
                    Previsionales: "",
                    Definitivos: "",
                    ProcesarAsientos: "",
                };

                switch (iTipoFlag) {
                    case PREVISIONAL:
                        oEntry.Previsionales = "X";
                        oEntry.ProcesarAsientos = "X";
                        break;
                    case CONFIRMAR_PREVISIONAL:
                        oEntry.Previsionales = "X";
                        break;
                    case DEFINITIVO:
                        oEntry.Definitivos = "X";
                        oEntry.ProcesarAsientos = "X";
                        break;
                    case CONFIRMAR_DEFINITIVO:
                        oEntry.Definitivos = "X";
                        break;
                }

                let oModel = oDataServices.getModel();
                oModel.create(this.entitySet, oEntry, {
                    success: resolve,
                    error: reject,
                    async: true
                });
            });
        }

    };
});