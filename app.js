angular.module('travelApp', [])
.controller('TravelController', function($scope) {
    $scope.travelers = [
        { id: 1, fullName: 'Jane Doe', age: 29, sex: 'Female', country: 'Canada', status: 'Single' },
        { id: 2, fullName: 'John Doe', age: 35, sex: 'Male', country: 'USA', status: 'Married' },
    ];

    let nextId = 4;
    $scope.selectedTraveler = null;
    $scope.isNew = false;

    $scope.selectTraveler = function(traveler) {
        $scope.selectedTraveler = angular.copy(traveler);
        $scope.isNew = false;
    };

    $scope.newTraveler = function() {
        $scope.selectedTraveler = {
            fullName: '',
            age: '',
            sex: '',
            country: '',
            status: ''
        };
        $scope.isNew = true;
    };

    $scope.saveTraveler = function() {
        if ($scope.isNew) {
            $scope.selectedTraveler.id = nextId++;
            $scope.travelers.push(angular.copy($scope.selectedTraveler));
        } else {
            for (let i = 0; i < $scope.travelers.length; i++) {
                if ($scope.travelers[i].id === $scope.selectedTraveler.id) {
                    $scope.travelers[i] = angular.copy($scope.selectedTraveler);
                    break;
                }
            }
        }
        $scope.cancel();
    };

    $scope.deleteTraveler = function() {
        if (confirm("Delete this traveler?")) {
            $scope.travelers = $scope.travelers.filter(t => t.id !== $scope.selectedTraveler.id);
            $scope.cancel();
        }
    };

    $scope.cancel = function() {
        $scope.selectedTraveler = null;
        $scope.isNew = false;
    };
});
