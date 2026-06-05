#include "rules/VelocityRule.h"

std::pair<int, bool> VelocityRule::evaluate(const RiskContext& context) const {
    // In a real system, we would query the database for recent transaction counts
    // For this demonstration, we'll return a low score
    return {10, false};
}
