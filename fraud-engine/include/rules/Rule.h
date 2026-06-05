#pragma once

#include "models/RiskContext.h"
#include <string>
#include <utility>

class Rule {
public:
    virtual ~Rule() = default;
    virtual std::string getName() const = 0;
    
    // Returns {score, triggered}
    // Score is 0-100 for this specific rule
    virtual std::pair<int, bool> evaluate(const RiskContext& context) const = 0;
};
