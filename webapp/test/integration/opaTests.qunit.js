sap.ui.require(
    [
        'sap/fe/test/JourneyRunner',
        'mt/ch/managetravel/test/integration/FirstJourney',
		'mt/ch/managetravel/test/integration/pages/TravelList',
		'mt/ch/managetravel/test/integration/pages/TravelObjectPage',
		'mt/ch/managetravel/test/integration/pages/BookingObjectPage'
    ],
    function(JourneyRunner, opaJourney, TravelList, TravelObjectPage, BookingObjectPage) {
        'use strict';
        var JourneyRunner = new JourneyRunner({
            // start index.html in web folder
            launchUrl: sap.ui.require.toUrl('mt/ch/managetravel') + '/index.html'
        });

       
        JourneyRunner.run(
            {
                pages: { 
					onTheTravelList: TravelList,
					onTheTravelObjectPage: TravelObjectPage,
					onTheBookingObjectPage: BookingObjectPage
                }
            },
            opaJourney.run
        );
    }
);