#include "api/HttpServer.h"
#include "utils/Logger.h"

int main() {
    Logger::log(Logger::Level::INFO, "Initializing Fraud Engine...");
    
    HttpServer server(8080);
    server.start();
    
    return 0;
}
