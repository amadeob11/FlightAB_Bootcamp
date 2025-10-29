sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"flightab/test/integration/pages/ZcFlightAb1List",
	"flightab/test/integration/pages/ZcFlightAb1ObjectPage",
	"flightab/test/integration/pages/ZR_FLIGHT_DETAILs_AB1ObjectPage"
], function (JourneyRunner, ZcFlightAb1List, ZcFlightAb1ObjectPage, ZR_FLIGHT_DETAILs_AB1ObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('flightab') + '/test/flp.html#app-preview',
        pages: {
			onTheZcFlightAb1List: ZcFlightAb1List,
			onTheZcFlightAb1ObjectPage: ZcFlightAb1ObjectPage,
			onTheZR_FLIGHT_DETAILs_AB1ObjectPage: ZR_FLIGHT_DETAILs_AB1ObjectPage
        },
        async: true
    });

    return runner;
});

