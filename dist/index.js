"use strict";
// Wire types shared by ile-api (responses it produces, request bodies it
// accepts) and ile-app (what it sends and renders). Field names are
// camelCase on the wire; the API maps from snake_case DB columns.
//
// Timestamps are ISO-8601 strings. Money is a number in major units
// (e.g. 1250.5 = £1,250.50) alongside an explicit currency code.
Object.defineProperty(exports, "__esModule", { value: true });
exports.PROPERTY_RULES = void 0;
exports.PROPERTY_RULES = ['no_smoking', 'no_pets', 'sharers_ok'];
