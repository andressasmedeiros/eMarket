import './App.css';
import {Component} from "react";
import Login from "./components/login/login.component";
import {Navigate, Route, Routes} from "react-router-dom";
import {withRouter} from "./common/with-router";
import Home from "./components/home/home.component";

class App extends Component {

    render() {
        return (
            <div>
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/login" element={<Login/>}/>

                    <Route path="*" element={<Navigate to="/" replace/>}/>
                </Routes>
            </div>
        );
    }
}

export default withRouter(App);
