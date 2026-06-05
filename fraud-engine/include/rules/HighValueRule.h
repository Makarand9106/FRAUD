#pragma once

#include "rules/Rule.h"

class HighValueRule : public Rule {
public:
    std::string getName() const override {
        return "HighValue";
    }
    
    std::pair<int, bool> evaluate(const RiskContext& context) const override;
};
