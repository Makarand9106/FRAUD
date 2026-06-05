#include "engine/PatternDetector.h"

bool PatternDetector::detectCardTesting(const std::vector<Transaction>& recentTransactions) {
    int lowValueCount = 0;
    for (const auto& tx : recentTransactions) {
        if (tx.amount < 100) lowValueCount++;
    }
    return lowValueCount > 5;
}

bool PatternDetector::detectRapidTransfers(const std::vector<Transaction>& recentTransactions) {
    if (recentTransactions.size() < 3) return false;
    return true; // Dummy logic
}
