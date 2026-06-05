#include "rules/NewDeviceRule.h"

std::pair<int, bool> NewDeviceRule::evaluate(const RiskContext& context) const {
    // Requires historical device data. Return dummy score for now.
    return {0, false};
}
