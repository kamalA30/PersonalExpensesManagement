"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Expensesmodule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const Expenses_entity_1 = require("./Expenses.entity");
const jwt_1 = require("@nestjs/jwt");
const ExpensesController_1 = require("./ExpensesController");
const ExpensesService_1 = require("./ExpensesService");
const SECRET = process.env.SECRET;
let Expensesmodule = class Expensesmodule {
};
exports.Expensesmodule = Expensesmodule;
exports.Expensesmodule = Expensesmodule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: Expenses_entity_1.ExpensesEntity.name, schema: Expenses_entity_1.ExpensesSchema }]),
            jwt_1.JwtModule.register({
                secret: 'SECRET',
                signOptions: { expiresIn: '1h' },
            }),
        ],
        controllers: [ExpensesController_1.ExpensesController],
        providers: [ExpensesService_1.ExpensesService],
    })
], Expensesmodule);
//# sourceMappingURL=Expenses.module.js.map