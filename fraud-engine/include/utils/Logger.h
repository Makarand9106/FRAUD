#pragma once

#include <iostream>
#include <string>
#include <mutex>
#include <chrono>
#include <iomanip>

class Logger {
public:
    enum class Level {
        INFO,
        WARNING,
        ERROR,
        DEBUG
    };

    static void log(Level level, const std::string& message) {
        std::lock_guard<std::mutex> lock(getMutex());
        
        auto now = std::chrono::system_clock::now();
        auto in_time_t = std::chrono::system_clock::to_time_t(now);
        
        std::cout << "[" << std::put_time(std::localtime(&in_time_t), "%Y-%m-%d %X") << "] ";
        
        switch (level) {
            case Level::INFO: std::cout << "[INFO] "; break;
            case Level::WARNING: std::cout << "[WARN] "; break;
            case Level::ERROR: std::cout << "[ERROR] "; break;
            case Level::DEBUG: std::cout << "[DEBUG] "; break;
        }
        
        std::cout << message << std::endl;
    }

private:
    static std::mutex& getMutex() {
        static std::mutex mtx;
        return mtx;
    }
};
