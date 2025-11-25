"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SuggestionsModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const suggestions_service_1 = require("./suggestions.service");
const suggestions_controller_1 = require("./suggestions.controller");
const suggestion_repository_1 = require("./repositories/suggestion.repository");
const suggestion_entity_1 = require("./entities/suggestion.entity");
const comments_module_1 = require("../comments/comments.module");
let SuggestionsModule = class SuggestionsModule {
};
exports.SuggestionsModule = SuggestionsModule;
exports.SuggestionsModule = SuggestionsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: suggestion_entity_1.Suggestion.name, schema: suggestion_entity_1.SuggestionSchema }]),
            comments_module_1.CommentsModule,
        ],
        controllers: [suggestions_controller_1.SuggestionsController],
        providers: [suggestions_service_1.SuggestionsService, suggestion_repository_1.SuggestionRepository],
        exports: [suggestions_service_1.SuggestionsService, suggestion_repository_1.SuggestionRepository],
    })
], SuggestionsModule);
//# sourceMappingURL=suggestions.module.js.map