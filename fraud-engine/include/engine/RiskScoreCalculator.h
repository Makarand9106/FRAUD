#pragma once
#include <map>
#include <string>

class RiskScoreCalculator {
public:
    static int calculateFinalScore(const std::map<std::string, int>& ruleScores);
};
