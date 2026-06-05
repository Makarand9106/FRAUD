#include "rules/MerchantRiskRule.h"

std::pair<int, bool> MerchantRiskRule::evaluate(const RiskContext& context) const {
    // Flag high risk categories
    if (context.transaction.merchantCategory == "CASINO" || context.transaction.merchantCategory == "CRYPTOCURRENCY") {
        return {40, true};
    }
    return {0, false};
}
