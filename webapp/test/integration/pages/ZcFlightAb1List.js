sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'flightab',
            componentId: 'ZcFlightAb1List',
            contextPath: '/ZcFlightAb1'
        },
        CustomPageDefinitions
    );
});