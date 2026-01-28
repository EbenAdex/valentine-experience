"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var nodemailer_1 = require("nodemailer");
var cors_1 = require("cors");
var app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Email configuration - update these with your actual email service
var transporter = nodemailer_1.default.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
    },
});
// Email templates and recipients mapping
var recipientEmails = {
    ewami: "ewami@example.com",
    deborah: "deborah@example.com",
    simi: "simi@example.com",
    adejoke: "adejoke@example.com",
    darasimi: "darasimi@example.com",
};
app.post("/api/send-email", function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, email, nickname, answer, subject, message, htmlContent, error_1;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                _a = req.body, email = _a.email, nickname = _a.nickname, answer = _a.answer;
                // Verify the email is in our allowed list
                if (!Object.values(recipientEmails).includes(email)) {
                    return [2 /*return*/, res.status(400).json({ error: "Invalid recipient" })];
                }
                subject = "Valentine's Response from ".concat(nickname);
                message = answer === "ofcourse"
                    ? "".concat(nickname, " said \"Of course\"! \uD83C\uDF89")
                    : "".concat(nickname, " said \"Yes\"! \uD83D\uDC95");
                htmlContent = "\n      <h2>Valentine's Response!</h2>\n      <p><strong>".concat(nickname, "</strong> responded to your Valentine's request:</p>\n      <p style=\"font-size: 1.2em; color: #e11d48;\"><strong>").concat(message, "</strong></p>\n      <p style=\"color: #6b7280; font-size: 0.9em;\">Sent on ").concat(new Date().toLocaleString(), "</p>\n    ");
                return [4 /*yield*/, transporter.sendMail({
                        from: process.env.EMAIL_USER,
                        to: email,
                        subject: subject,
                        html: htmlContent,
                    })];
            case 1:
                _b.sent();
                res.json({ success: true, message: "Email sent successfully" });
                return [3 /*break*/, 3];
            case 2:
                error_1 = _b.sent();
                console.error("Email send error:", error_1);
                res.status(500).json({
                    error: "Failed to send email",
                    details: error_1 instanceof Error ? error_1.message : "Unknown error",
                });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
var PORT = process.env.PORT || 3001;
app.listen(PORT, function () {
    console.log("Server running on port ".concat(PORT));
});
