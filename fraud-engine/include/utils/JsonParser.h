#pragma once
#include <nlohmann/json.hpp>
#include <string>

// Header-only JsonParser utility
class JsonParser {
public:
    static nlohmann::json parse(const std::string& input) {
        return nlohmann::json::parse(input);
    }
};
