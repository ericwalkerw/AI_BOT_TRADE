import MainController from "./src/Common/MainController.js";
class Main {
    constructor() {
        MainController.instance = new MainController();
    }
}

new Main();