"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseService = void 0;
const mongodb_1 = require("mongodb");
const decorators_1 = require("@nestjs/common/decorators");
const DB_URL = "mongodb+srv://mass--01mas:5dPDLtppPfp4UDW2@cluster0.ecjsg0g.mongodb.net/kalhaddad ";
let DatabaseService = class DatabaseService {
    async connect() {
        console.log("MONGODB_URI:", process.env.DB_URL);
        try {
            this.client = new mongodb_1.MongoClient(DB_URL);
            await this.client.connect();
            console.log('Connected to database successfully!');
        }
        catch (error) {
            console.log('error Occur While connection to database', error);
        }
    }
    getDb(databaseName) {
        return this.client.db(databaseName);
    }
    async close() {
        await this.client.close();
        console.log('Disconnected Successfully  from database');
    }
};
exports.DatabaseService = DatabaseService;
exports.DatabaseService = DatabaseService = __decorate([
    (0, decorators_1.Injectable)()
], DatabaseService);
//# sourceMappingURL=database.service.js.map