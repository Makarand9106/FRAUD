#pragma once

#include <string>
#include <vector>
#include <map>
#include <nlohmann/json.hpp>

struct FraudResult {
    int riskScore = 0;
    bool isFraud = false;
    std::string severity = "low";
    std::vector<std::string> triggeredRules;
    std::string recommendation = "APPROVE";
    long long processingTimeMs = 0;
    std::map<std::string, int> ruleBreakdown;

    NLOHMANN_DEFINE_TYPE_INTRUSIVE(FraudResult, riskScore, isFraud, severity, triggeredRules, recommendation, processingTimeMs, ruleBreakdown)
};
