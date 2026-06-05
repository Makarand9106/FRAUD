#include "api/HttpServer.h"
#include "utils/Logger.h"
#include "utils/ThreadPool.h"
#include <httplib.h>
#include <nlohmann/json.hpp>

using json = nlohmann::json;

HttpServer::HttpServer(int port) : port(port), analyzer() {}

void HttpServer::start() {
    httplib::Server svr;
    ThreadPool pool(std::thread::hardware_concurrency());

    svr.Post("/analyze", [this, &pool](const httplib::Request& req, httplib::Response& res) {
        try {
            auto j = json::parse(req.body);
            Transaction txn = j.get<Transaction>();
            
            auto future = pool.enqueue([this, txn]() {
                return analyzer.analyze(txn);
            });
            
            FraudResult result = future.get();
            
            json res_json = result;
            res.set_content(res_json.dump(), "application/json");
        } catch (const std::exception& e) {
            Logger::log(Logger::Level::ERROR, std::string("Error processing request: ") + e.what());
            res.status = 400;
            res.set_content(R"({"error": "Bad Request"})", "application/json");
        }
    });

    svr.Get("/health", [](const httplib::Request&, httplib::Response& res) {
        res.set_content(R"({"status": "ok"})", "application/json");
    });

    Logger::log(Logger::Level::INFO, "Server started on port " + std::to_string(port));
    svr.listen("0.0.0.0", port);
}
