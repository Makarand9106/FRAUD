#include "engine/FraudAnalyzer.h"
#include "models/RiskContext.h"
#include <chrono>

FraudAnalyzer::FraudAnalyzer() : ruleEngine() {}

FraudResult FraudAnalyzer::analyze(const Transaction& transaction) const {
    auto start = std::chrono::high_resolution_clock::now();
    
    RiskContext context(transaction);
    FraudResult result;
    
    ruleEngine.evaluateAll(context, result.riskScore, result.ruleBreakdown, result.triggeredRules);
    
    result.isFraud = result.riskScore >= 70;
    
    if (result.riskScore >= 90) {
        result.severity = "critical";
        result.recommendation = "BLOCK";
    } else if (result.riskScore >= 70) {
        result.severity = "high";
        result.recommendation = "FLAG";
    } else if (result.riskScore >= 40) {
        result.severity = "medium";
        result.recommendation = "REVIEW";
    } else {
        result.severity = "low";
        result.recommendation = "APPROVE";
    }
    
    auto end = std::chrono::high_resolution_clock::now();
    result.processingTimeMs = std::chrono::duration_cast<std::chrono::milliseconds>(end - start).count();
    
    return result;
}
