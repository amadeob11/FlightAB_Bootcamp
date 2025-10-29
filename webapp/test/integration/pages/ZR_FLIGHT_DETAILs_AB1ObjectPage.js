sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'flightab',
            componentId: 'ZR_FLIGHT_DETAILs_AB1ObjectPage',
            contextPath: '/ZcFlightAb1/_DetailsAB1'
        },
        CustomPageDefinitions
    );
});