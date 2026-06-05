#include "engine/RiskScoreCalculator.h"
#include <cassert>
#include <map>
#include <iostream>

void testRiskScoreCalculator() {
    std::map<std::string, int> scores = {
        {"HighValue", 50},
        {"ImpossibleTravel", 30}
    };
    int finalScore = RiskScoreCalculator::calculateFinalScore(scores);
    assert(finalScore == 80);
    std::cout << "RiskScoreCalculator tests passed!" << std::endl;
}

int main() {
    testRiskScoreCalculator();
    return 0;
}
