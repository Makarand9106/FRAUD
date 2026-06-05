#pragma once

#include "models/Transaction.h"
#include "models/FraudResult.h"
#include "engine/RuleEngine.h"
#include <chrono>

class FraudAnalyzer {
public:
    FraudAnalyzer();
    
    FraudResult analyze(const Transaction& transaction) const;

private:
    RuleEngine ruleEngine;
};
