#include "engine/RuleEngine.h"
#include "rules/HighValueRule.h"
#include "rules/ImpossibleTravelRule.h"
#include <algorithm>

RuleEngine::RuleEngine() {
    rules.push_back(std::make_unique<HighValueRule>());
    rules.push_back(std::make_unique<ImpossibleTravelRule>());
    // Add more rules here
}

void RuleEngine::evaluateAll(const RiskContext& context, 
                             int& outTotalScore, 
                             std::map<std::string, int>& outBreakdown, 
                             std::vector<std::string>& outTriggeredRules) const {
    outTotalScore = 0;
    
    for (const auto& rule : rules) {
        auto [score, triggered] = rule->evaluate(context);
        
        if (triggered) {
            outTriggeredRules.push_back(rule->getName());
            outBreakdown[rule->getName()] = score;
            outTotalScore += score;
        }
        
        if (outTotalScore >= 100) {
            outTotalScore = 100;
            // Short-circuit on definitive fraud can be done here, 
            // but we might want all rules to be evaluated for analysis.
        }
    }
    
    // Cap score at 100
    outTotalScore = std::min(100, outTotalScore);
}
