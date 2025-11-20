"use strict";
exports.__esModule = true;
var react_1 = require("react");
var Heading_1 = require("./typography/Heading");
var applist_1 = require("../lib/applist");
var link_1 = require("next/link");
var ProgressBar_1 = require("./ProgressBar");
// IMPORTANT TODO: find another way to render the icons
function AppGrid(_a) {
    function addApp() {
        var select = document.querySelector("select");
        var id = select === null || select === void 0 ? void 0 : select.value;
        var app = applist_1["default"].find(function (app) { return app.id === id; });
        if (app) {
            applist_1["default"].push(app);
        }
    }
    return (react_1["default"].createElement("div", null,
        react_1["default"].createElement("div", { className: "flex justify-between" },
            react_1["default"].createElement(Heading_1["default"], { type: "h2" }, "Apps"),
            react_1["default"].createElement("div", { className: "mt-4" },
                react_1["default"].createElement(ProgressBar_1["default"], null),
                react_1["default"].createElement("p", { className: "mt-1 text-gray-300" }, "Using 5/10 Apps"))),
        react_1["default"].createElement("div", { className: "flex grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" },
            applist_1["default"].map(function (app) { return (react_1["default"].createElement("div", { key: app.id, className: "bg-slate-800 p-4 rounded-lg max-w-xs flex flex-col items-start" },
                react_1["default"].createElement("div", { className: "flex-0" },
                    react_1["default"].createElement("div", { dangerouslySetInnerHTML: { __html: app.icon } }),
                    react_1["default"].createElement("h3", { className: "text-2xl font-bold mb-1" }, app.name)),
                react_1["default"].createElement("p", { className: "text-gray-400 mb-2 flex-1" }, app.description),
                react_1["default"].createElement(link_1["default"], { href: "/apps/external/" + app.id, className: "mr-2 button" }, "Start"))); }),
            react_1["default"].createElement("div", { className: "border-slate-600 hover:border-slate-400 cursor-pointer border-2 border-dotted p-4 rounded-lg max-w-xs" },
                react_1["default"].createElement("div", { className: "font-bold text-gray-400 w-max flex flex-col gap-2" },
                    "ADD APP",
                    react_1["default"].createElement("select", { className: "bg-slate-800 text-gray-400" }, applist_1["default"].map(function (app) { return (react_1["default"].createElement("option", { key: app.id, value: app.id }, app.name)); })),
                    react_1["default"].createElement("button", null, "Add App"))))));
}
exports["default"] = AppGrid;
