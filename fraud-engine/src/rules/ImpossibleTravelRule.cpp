#include "rules/ImpossibleTravelRule.h"
#include <cmath>

// Haversine formula to calculate distance between two coordinates in km
double calculateDistance(double lat1, double lon1, double lat2, double lon2) {
    constexpr double R = 6371.0; // Earth's radius in km
    constexpr double PI = 3.14159265358979323846;
    
    double dLat = (lat2 - lat1) * PI / 180.0;
    double dLon = (lon2 - lon1) * PI / 180.0;
    
    lat1 = lat1 * PI / 180.0;
    lat2 = lat2 * PI / 180.0;
    
    double a = sin(dLat / 2) * sin(dLat / 2) +
               sin(dLon / 2) * sin(dLon / 2) * cos(lat1) * cos(lat2);
    double c = 2 * atan2(sqrt(a), sqrt(1 - a));
    return R * c;
}

std::pair<int, bool> ImpossibleTravelRule::evaluate(const RiskContext& context) const {
    const auto& currLoc = context.transaction.location;
    const auto& prevLoc = context.transaction.previousLocation;
    
    if (currLoc.lat == 0.0 && currLoc.lng == 0.0) return {0, false};
    if (prevLoc.lat == 0.0 && prevLoc.lng == 0.0) return {0, false};
    
    double distance = calculateDistance(currLoc.lat, currLoc.lng, prevLoc.lat, prevLoc.lng);
    
    // Simplification: if distance is > 500km, flag as impossible travel
    // A real implementation would parse timestamps and calculate speed.
    if (distance > 500.0) {
        return {70, true};
    }
    
    return {0, false};
}
