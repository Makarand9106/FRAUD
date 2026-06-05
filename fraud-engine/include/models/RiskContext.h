#pragma once

#include "models/Transaction.h"
#include <string>

struct RiskContext {
    Transaction transaction;
    
    RiskContext(const Transaction& txn) : transaction(txn) {}
};
