#include "engine/RiskScoreCalculator.h"
#include <algorithm>

int RiskScoreCalculator::calculateFinalScore(const std::map<std::string, int>& ruleScores) {
    int total = 0;
    for (const auto& pair : ruleScores) {
        total += pair.second;
    }
    return std::min(total, 100);
}
