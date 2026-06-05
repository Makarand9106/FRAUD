#pragma once

#include "rules/Rule.h"

class ImpossibleTravelRule : public Rule {
public:
    std::string getName() const override {
        return "ImpossibleTravel";
    }
    
    std::pair<int, bool> evaluate(const RiskContext& context) const override;
};
