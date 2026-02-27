import { Webview } from "webview-bun";

const webview = new Webview();

webview.navigate(`http://${process.env.HOSTNAME}:${process.env.PORT}`);
webview.run();