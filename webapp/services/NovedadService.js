sap.ui.define([
	"Transener/Operaciones/Penalidades/services/oDataServices"
], function (oDataServices) {
	"use strict";
	return {
		
		saveNovedad: function (data, onSuccessCallback, onErrorCallback) {
			var odataModel = oDataServices.getModel();
			data.Ens = data.Ens === "Si" ? "S" : "N" ;
			odataModel.create("/NovedadesServicioSet", data, {
				success: onSuccessCallback,
				error: onErrorCallback,
			});
		},

		loadNovedades: function (onSuccessCallback, onErrorCallback) {
			var odataModel = oDataServices.getModel();
			odataModel.read("/NovedadesServicioSet", {
				success: onSuccessCallback,
				error: onErrorCallback
			});
		},

		save: function (novedad, onSuccessCallback, onErrorCallback) {
			var odataModel = oDataServices.getModel();
			novedad.Ens = novedad.Ens === "Si" ? "S" : "N" ;
			odataModel.update("/NovedadesServicioSet('" + novedad.Id + "')", novedad, {
				success: onSuccessCallback,
				error: onErrorCallback,
			});
		},

		loadNovedadesLineas: function (filters, onSuccessCallback, onErrorCallback) {
			if(!filters) {
				filters = [];
			}
			var odataModel = oDataServices.getModel();
			odataModel.read("/NovedadesLineasSet", {
				success: onSuccessCallback,
				error: onErrorCallback,
				filters: filters
			});
		},
		
		loadNovedadesConexiones: function (filters, onSuccessCallback, onErrorCallback) {
			if(!filters) {
				filters = [];
			}
			var odataModel = oDataServices.getModel();
			odataModel.read("/NovedadesConexionesSet", {
				success: onSuccessCallback,
				error: onErrorCallback,
				filters: filters
			});
		},
		
		loadNovedadesReactivos: function (filters, onSuccessCallback, onErrorCallback) {
			if(!filters) {
				filters = [];
			}
			var odataModel = oDataServices.getModel();
			odataModel.read("/NovedadesReactivosSet", {
				success: onSuccessCallback,
				error: onErrorCallback,
				filters: filters
			});
		},
		
		loadNovedadesTransformadores: function (filters, onSuccessCallback, onErrorCallback) {
			if(!filters) {
				filters = [];
			}
			var odataModel = oDataServices.getModel();
			odataModel.read("/NovedadesTransformadoresSet", {
				success: onSuccessCallback,
				error: onErrorCallback,
				filters: filters
			});
		},

        loadNovedadesAutomatismos: function (aFilters) {
		    return new Promise((resolve, reject) => {
                if(!aFilters) {
                    aFilters = [];
                }
                let odataModel = oDataServices.getModel();
                odataModel.read("/AutomatismosSet", {
                    success: resolve,
                    error: reject,
                    filters: aFilters
                });
            });
        },

		saveLinea: function (data, onSuccessCallback, onErrorCallback) {
			delete data.__metadata;
			delete data.Penalidad;
			data.Auth = data.Auth === "Si" ? "S" : "N" ;
			data.MontoPenalidad = this.convertToPlainUSNumberString(data.MontoPenalidad);
			data.MontoRemunPerdida = this.convertToPlainUSNumberString(data.MontoRemunPerdida);
			data.UXTValor = this.convertToPlainUSNumberString(data.UXTValor);
			data.DIMA = this.convertToPlainUSNumberString(data.DIMA);
			data.Longitud = this.convertToPlainUSNumberString(data.Longitud);
			data.Rest = this.convertToPlainUSNumberString(data.Rest);
			data.Tiempo = this.convertToPlainUSNumberString(data.Tiempo);
			
			var odataModel = oDataServices.getModel();
			odataModel.create("/NovedadesLineasSet", data, {
				success: onSuccessCallback,
				error: onErrorCallback
			});
		},
		saveTransformador: function (data, onSuccessCallback, onErrorCallback) {
			delete(data.__metadata);
			delete(data.Penalidad);
			data.MontoPenalidad = data.MontoPenalidad.replaceAll(".", "");
			data.MontoPenalidad = data.MontoPenalidad.replace(",", ".");
			data.MontoRemunPerdida = data.MontoRemunPerdida.replaceAll(".", "");
			data.MontoRemunPerdida = data.MontoRemunPerdida.replace(",", ".");
			data.UXTValor = data.UXTValor.replaceAll(".", "");
			data.UXTValor = data.UXTValor.replace(",", ".");
			data.DIMA = data.DIMA.replaceAll(".", "");
			data.DIMA = data.DIMA.replace(",", ".");
			data.Potencia = data.Potencia.replace(",", ".");
			data.Auth = data.Auth === "Si" ? "S" : "N" ;
			data.Ens = data.Ens === "Si" ? "S" : "N" ;
			data.Tiempo = data.Tiempo.replaceAll(".", "");
			data.Tiempo = data.Tiempo.replace(",", ".");
			data.Rest = data.Rest.replaceAll(".", "");
			data.Rest = data.Rest.replace(",", ".");
			var odataModel = oDataServices.getModel();
			odataModel.create("/NovedadesTransformadoresSet", data, {
				success: onSuccessCallback,
				error: onErrorCallback,
			});
		},
		
		saveEquipoReactivo: function (data, onSuccessCallback, onErrorCallback) {
			delete(data.__metadata);
			delete(data.Penalidad);
			data.MontoPenalidad = data.MontoPenalidad.replaceAll(".", "");
			data.MontoPenalidad = data.MontoPenalidad.replace(",", ".");
			data.MontoRemunPerdida = data.MontoRemunPerdida.replaceAll(".", "");
			data.MontoRemunPerdida = data.MontoRemunPerdida.replace(",", ".");
			data.UXTValor = data.UXTValor.replaceAll(".", "");
			data.UXTValor = data.UXTValor.replace(",", ".");
			data.DIMA = data.DIMA.replaceAll(".", "");
			data.DIMA = data.DIMA.replace(",", ".");
			data.Potencia = data.Potencia.replace(",", ".");
			data.Auth = data.Auth === "Si" ? "S" : "N" ;
			data.Tiempo = data.Tiempo.replaceAll(".", "");
			data.Tiempo = data.Tiempo.replace(",", ".");
			data.Rest = data.Rest.replaceAll(".", "");
			data.Rest = data.Rest.replace(",", ".");
			var odataModel = oDataServices.getModel();
			odataModel.create("/NovedadesReactivosSet", data, {
				success: onSuccessCallback,
				error: onErrorCallback,
			});
		},
		
		saveConexion: function (data, onSuccessCallback, onErrorCallback){
			delete(data.__metadata);
			delete(data.Penalidad);
			data.Auth = (data.Auth).toUpperCase() === "SI" ? "S" : "N" ;
			data.MontoPenalidad = data.MontoPenalidad.replaceAll(".", "");
			data.MontoPenalidad = data.MontoPenalidad.replace(",", ".");
			data.MontoRemunPerdida = data.MontoRemunPerdida.replaceAll(".", "");
			data.MontoRemunPerdida = data.MontoRemunPerdida.replace(",", ".");
			data.UXTValor = data.UXTValor.replaceAll(".", "");
			data.UXTValor = data.UXTValor.replace(",", ".");
			data.DIMA = data.DIMA.replaceAll(".", "");
			data.DIMA = data.DIMA.replace(",", ".");
			data.Tiempo = data.Tiempo.replaceAll(".", "");
			data.Tiempo = data.Tiempo.replace(",", ".");
			// data.Auth = data.Auth === "Si" ? "S" : "N" ;
			var odataModel = oDataServices.getModel();
			odataModel.create("/NovedadesConexionesSet", data, {
				success: onSuccessCallback,
				error: onErrorCallback,
			});
		},

        saveAutomatismos: function (data, onSuccessCallback, onErrorCallback) {
            delete data.CargoVariablex;
            delete data.Formulax;
            delete data.Totalx;
			data.CargoVariable = data.CargoVariable.replaceAll(".", "");
            data.CargoVariable = data.CargoVariable.replace(",", ".");
            //data.CargoVariable = isNaN(parseFloat(data.CargoVariable)) ? "0.00" : data.CargoVariable;
            data.Total = data.Total.replaceAll(".", "");
            data.Total = data.Total.replace(",", ".");
            //data.Total = isNaN(parseFloat(data.Total)) ? "0.00" : data.Total;
            var odataModel = oDataServices.getModel();
            odataModel.update(data.__metadata.id.substr(data.__metadata.id.lastIndexOf("/")), data, {
                success: onSuccessCallback,
                error: onErrorCallback,
            });
        },
		convertToPlainUSNumberString: function (europeanStr) {
			if (!europeanStr) return "";
		
			// Eliminar separadores de miles (puntos)
			// Reemplazar la coma decimal por punto
			const plainUSStr = europeanStr.replaceAll(".", "").replace(",", ".");
		
			return plainUSStr;
		}
		
		
        
	};
});