#pragma once

#include "engine/FraudAnalyzer.h"
#include <string>

class HttpServer {
public:
    HttpServer(int port);
    void start();

private:
    int port;
    FraudAnalyzer analyzer;
};
