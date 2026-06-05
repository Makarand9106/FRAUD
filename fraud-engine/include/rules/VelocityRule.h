#pragma once
#include "rules/Rule.h"

class VelocityRule : public Rule {
public:
    std::string getName() const override { return "Velocity"; }
    std::pair<int, bool> evaluate(const RiskContext& context) const override;
};
