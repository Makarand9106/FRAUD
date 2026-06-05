#include "rules/HighValueRule.h"

std::pair<int, bool> HighValueRule::evaluate(const RiskContext& context) const {
    double amount = context.transaction.amount;
    
    // Simple logic: amount > 100000 -> score 50
    // amount > 500000 -> score 80
    // amount > 1000000 -> score 100
    
    if (amount >= 1000000) {
        return {100, true};
    } else if (amount >= 500000) {
        return {80, true};
    } else if (amount >= 100000) {
        return {50, true};
    }
    
    return {0, false};
}
