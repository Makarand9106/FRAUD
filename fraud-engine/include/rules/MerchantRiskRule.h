#pragma once
#include "rules/Rule.h"

class MerchantRiskRule : public Rule {
public:
    std::string getName() const override { return "MerchantRisk"; }
    std::pair<int, bool> evaluate(const RiskContext& context) const override;
};
