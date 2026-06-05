#pragma once

#include "rules/Rule.h"
#include <vector>
#include <memory>
#include <map>

class RuleEngine {
public:
    RuleEngine();
    
    // Evaluate all rules and return {totalScore, ruleBreakdown, triggeredRules}
    void evaluateAll(const RiskContext& context, 
                     int& outTotalScore, 
                     std::map<std::string, int>& outBreakdown, 
                     std::vector<std::string>& outTriggeredRules) const;

private:
    std::vector<std::unique_ptr<Rule>> rules;
};
