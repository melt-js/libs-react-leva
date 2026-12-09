(function (global, factory) {
	typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('hel-lib-proxy')) :
	typeof define === 'function' && define.amd ? define(['exports', 'hel-lib-proxy'], factory) :
	(global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global["libs-react-leva"] = {}, global.HelLibProxy));
})(this, (function (exports, helLibProxy) { 'use strict';

	/*
	|--------------------------------------------------------------------------
	|
	| 对应 package.json/appGroupName
	|
	|--------------------------------------------------------------------------
	*/
	const LIB_NAME = 'libs-react-leva';

	/**
	 * 组件类型导出文件，同时作为 rollup 打包入口：打包后是仅含 hel-lib-proxy 的空壳，
	 * 真正的组件在运行时由 hel 通过 hel_dist 载入。
	 */
	const lib = helLibProxy.exposeLib(LIB_NAME);
	const DownloadExampleButton = lib.DownloadExampleButton;
	const PropsPanel = lib.PropsPanel;
	const PropsPlayground = lib.PropsPlayground;
	const CodePlayground = lib.CodePlayground;
	const CodePlaygroundDialog = lib.CodePlaygroundDialog;
	const CodePlaygroundEditor = lib.CodePlaygroundEditor;
	const CodePlaygroundRunner = lib.CodePlaygroundRunner;
	const ScreenfullButton = lib.ScreenfullButton;
	const DemoToolbar = lib.DemoToolbar;
	const LevaToolbar = lib.LevaToolbar;
	const DemoStage = lib.DemoStage;
	const LevaStage = lib.LevaStage;
	const LevaLayout = lib.LevaLayout;
	const LevaWorkbench = lib.LevaWorkbench;
	const LevaNavbar = lib.LevaNavbar;
	const LevaFooter = lib.LevaFooter;
	const LevaPage = lib.LevaPage;
	const ComponentDocs = lib.ComponentDocs;
	const SplitPane = lib.SplitPane;
	const DemoTabs = lib.DemoTabs;
	const LevaTabs = lib.LevaTabs;

	exports.CodePlayground = CodePlayground;
	exports.CodePlaygroundDialog = CodePlaygroundDialog;
	exports.CodePlaygroundEditor = CodePlaygroundEditor;
	exports.CodePlaygroundRunner = CodePlaygroundRunner;
	exports.ComponentDocs = ComponentDocs;
	exports.DemoStage = DemoStage;
	exports.DemoTabs = DemoTabs;
	exports.DemoToolbar = DemoToolbar;
	exports.DownloadExampleButton = DownloadExampleButton;
	exports.LevaFooter = LevaFooter;
	exports.LevaLayout = LevaLayout;
	exports.LevaNavbar = LevaNavbar;
	exports.LevaPage = LevaPage;
	exports.LevaStage = LevaStage;
	exports.LevaTabs = LevaTabs;
	exports.LevaToolbar = LevaToolbar;
	exports.LevaWorkbench = LevaWorkbench;
	exports.PropsPanel = PropsPanel;
	exports.PropsPlayground = PropsPlayground;
	exports.ScreenfullButton = ScreenfullButton;
	exports.SplitPane = SplitPane;
	exports.default = lib;
	exports.lib = lib;

	Object.defineProperty(exports, '__esModule', { value: true });

}));
