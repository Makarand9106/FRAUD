#include "engine/RuleEngine.h"
#include "rules/HighValueRule.h"
#include <cassert>
#include <iostream>

void testRuleEngine() {
    RuleEngine engine;
    engine.addRule(std::make_shared<HighValueRule>());
    
    RiskContext ctx;
    ctx.transaction.amount = 5000000;
    
    auto result = engine.evaluateContext(ctx);
    assert(result.isFraud == true);
    assert(result.riskScore > 0);
    std::cout << "RuleEngine tests passed!" << std::endl;
}

int main() {
    testRuleEngine();
    return 0;
}
