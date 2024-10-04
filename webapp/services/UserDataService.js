sap.ui.define([
	//helpers
	"Transener/Operaciones/Penalidades/utils/FioriHelper",
	"Transener/Operaciones/Penalidades/utils/FioriComponentHelper",
	"Transener/Operaciones/Penalidades/utils/FormatHelper",
	"Transener/Operaciones/Penalidades/utils/i18nTranslationHelper",
	"Transener/Operaciones/Penalidades/utils/MessageBoxHelper"
], function(FioriHelper, FioriComponentHelper, FormatHelper, i18nTranslationHelper, MessageBoxHelper) {
	"use strict";

	return {
		
		_servicePathPrefix: "/services/userapi",
		_servicePath: "/attributes",
		
		getModel: function() {
			//gets component
	    	var component = FioriComponentHelper.getComponent();
			//gets model
			var jsonModel = component.byId("App").getModel("UserData");
			//checks if the model exists
			if (!jsonModel) {
				jsonModel = new sap.ui.model.json.JSONModel();
				jsonModel.setSizeLimit(9999);
				component.byId("App").setModel(jsonModel, "UserData");
				//initilializing
				jsonModel.setData({});
			}
			return jsonModel;
		},
		
		loadModel: function() {
			var UserDataService = this;
			// //reads user api
			// var path = this._servicePathPrefix + this._servicePath;
			// jQuery.ajax(path, {
			// 	method: "GET",
			// 	success: jQuery.proxy(UserDataService.onReadUserApiSuccess, UserDataService),
			// 	error: jQuery.proxy(UserDataService.onReadUserApiError, UserDataService)
			// });
			const url =   sap.ui.getCore().getModel("appCurrentInfo").appUrl  + "/user-api/currentUser";
            var oModel = new sap.ui.model.json.JSONModel() ;
            var mock = {
                firstname: "Dummy",
                lastname: "User",
                email: "dummy.user@com",
                name: "dummy.user@com",
                displayName: "Dummy User (dummy.user@com)",
				groups: [ "Mantenimiento_GerRegional",   
							"Examinadores_PT15",
							"Selector_evaluadores_PT15",
							"seguridadH_PT15",
							"Rep_Direccion_PT15",
							"MedicinaLaboral_PT15",
							"Gestion_Calidad_PT152",
							"Direccion_TecnicaPT15",
							"Auditor_Externo",
						    "Gestion_habilitaciones",
							"Solicitante_PT15",
						 	"Mantenimiento_Secretaria",
							"Director_Tecnico",
 							"Ger_Operaciones",
						  "Aprobacion_Habilitaciones" 
						]
            };

			oModel.loadData(url);
			var that = this;  
            oModel.dataLoaded()
                .then(() => {
                    //check if data has been loaded
                    //for local testing, set mock data
                    if (oModel.getData().email) {

						var cUrl = sap.ui.getCore().getModel("appCurrentInfo").appUrl+ '/IAS/scim/Users?filter=emails.value eq "' + oModel.getData().email + '"' 

						//Llamar a API del IAS
						$.ajax({
							type: "GET",
							contentType: "application/scim+json",
							url: cUrl,
							xhrFields: { withCredentials: false },
							dataType: "json",
							async: false,
							success: function (data, textStatus, jqXHR) {
								console.log("It works");
								var oModelUser = new sap.ui.model.json.JSONModel();
								oModelUser.setData(data.Resources);
								var  aDatosUsuario = that.armarDatos(data.Resources);
								oModel.setData(aDatosUsuario);
							},
							error: function (data, xhr, textStatus) { 
								console.log(data);
								console.log(xhr);
								console.log(textStatus);
							}
						});
						// Fin llamar a API del IAS
					}
					else{	
                        oModel.setData(mock);
                    }
                    // this.setModel(oModel, "userInfo");
                })
                .catch(() => {
                    oModel.setData(mock);
                });
		},

		armarDatos: function(datos) {
			var aGroupsTemporal = datos[0].groups;

			var aGroups = aGroupsTemporal.map(function(fila) {
				return fila.display;
			  });

			var aUserData = {
                firstname: datos[0].displayName,
                lastname:  datos[0].displayName,
                email: datos[0].emails[0].value,
                name: datos[0].emails[0].value,
                displayName: datos[0].displayName,
				groups: aGroups
            };
			return aUserData; 
		},

		onReadUserApiSuccess: function(data, textStatus, jqXHR) {
			//creates model
			var jsonModel = this.getModel();
			var data = { 
				TaxNumbers: data.tax_numbers
			};
			//sets data
			jsonModel.setData(data);
		},
				
		onReadUserApiError: function(jqXHR, textStatus, error) {
			
			//verifies if session is still active
			var sessionTimeoutResponseCode = 503;
			if (error.response.statusCode === sessionTimeoutResponseCode) {
				//session timeout
				FioriHelper.showSessionTimeoutMessageBox();
				return;
			}

			//gets error
			var errorText = error.response.body;
			//parses error
			var contentType = error.response.headers["Content-Type"];
			if (contentType.indexOf("text/html") >= 0) {
				//HTML
				errorText = $(error.response.body).text();
			}
			else if (contentType.indexOf("application/json") >= 0) {
				//JSON
				try {
					var oError = JSON.parse(errorText);
					errorText = oError.error.message.value;
				} catch (ex) {
					//error in parsing
					errorText = error.response.body;
				}
			}
			
			//error message
			errorText = i18nTranslationHelper.getTranslation("ErrorLoadingAssignedTaxNumbers") + ". \n\n" + errorText;
			MessageBoxHelper.showAlert("Error", errorText);
		}

	};
});