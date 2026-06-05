#include "rules/GeoAnomalyRule.h"

std::pair<int, bool> GeoAnomalyRule::evaluate(const RiskContext& context) const {
    // Flag if country is in a high-risk list
    if (context.transaction.location.country == "XX") {
        return {60, true};
    }
    return {0, false};
}
