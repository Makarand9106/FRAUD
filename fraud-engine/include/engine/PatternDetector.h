#pragma once
#include "models/Transaction.h"
#include <vector>

class PatternDetector {
public:
    static bool detectCardTesting(const std::vector<Transaction>& recentTransactions);
    static bool detectRapidTransfers(const std::vector<Transaction>& recentTransactions);
};
