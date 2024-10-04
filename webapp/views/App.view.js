sap.ui.jsview("Transener.Operaciones.Penalidades.views.App", {
	
	createContent: function () {

	    this.setDisplayBlock(true);

	    var app = new sap.m.App({
	        id: this.createId("app"),
	        pages: [
	            sap.ui.jsview(this.createId("Main"), "Transener.Operaciones.Penalidades.views.Main.Main")
	        ]
	    });
	    return app;
	}
});