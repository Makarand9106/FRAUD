#pragma once

#include <string>
#include <nlohmann/json.hpp>

struct Location {
    double lat = 0.0;
    double lng = 0.0;
    std::string city;
    std::string country;
    
    NLOHMANN_DEFINE_TYPE_INTRUSIVE(Location, lat, lng, city, country)
};

struct Transaction {
    std::string transactionId;
    std::string userId;
    std::string accountId;
    double amount = 0.0;
    std::string currency;
    std::string merchantCategory;
    Location location;
    std::string deviceId;
    std::string ipAddress;
    std::string timestamp; // ISO 8601
    
    // For specific rules
    Location previousLocation;
    std::string previousTimestamp;

    NLOHMANN_DEFINE_TYPE_INTRUSIVE(Transaction, transactionId, userId, accountId, amount, currency, merchantCategory, location, deviceId, ipAddress, timestamp, previousLocation, previousTimestamp)
};
