#pragma once
#include "rules/Rule.h"

class GeoAnomalyRule : public Rule {
public:
    std::string getName() const override { return "GeoAnomaly"; }
    std::pair<int, bool> evaluate(const RiskContext& context) const override;
};
