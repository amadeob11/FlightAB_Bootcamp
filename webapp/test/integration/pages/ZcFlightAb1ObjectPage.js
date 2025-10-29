sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'flightab',
            componentId: 'ZcFlightAb1ObjectPage',
            contextPath: '/ZcFlightAb1'
        },
        CustomPageDefinitions
    );
});