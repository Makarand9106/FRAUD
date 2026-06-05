#pragma once
#include "rules/Rule.h"

class NewDeviceRule : public Rule {
public:
    std::string getName() const override { return "NewDevice"; }
    std::pair<int, bool> evaluate(const RiskContext& context) const override;
};
