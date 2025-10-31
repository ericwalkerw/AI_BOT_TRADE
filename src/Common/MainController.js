import dotenv from "dotenv";


export default class MainController {
    constructor() {
        MainController.instance = this;
        dotenv.config();

        console.log("GET API:", process.env.API);
    }
}
MainController.instance = null;