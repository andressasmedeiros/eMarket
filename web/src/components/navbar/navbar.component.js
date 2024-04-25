import {useEffect} from "react";
import {Menubar} from "primereact/menubar";
import AuthVerify from "../../common/auth-verify";
import {withRouter} from "../../common/with-router";
import EventBus from "../../common/event-bus";
import "./navbar.css";
import useNavbarHook from "./navbar.hook";

function Navbar(props) {

    const {
        menuItems,
        logout,
        populateUsername,
        populateMenu,
        menuStartTemplate,
        menuEndTemplate
    } = useNavbarHook(props);

    useEffect(() => {
        EventBus.on("logout", () => {
            logout();
        });

        populateUsername();
        populateMenu();
    }, []); // eslint-disable-line

    return (
        <div>
            <div className="card">
                <Menubar
                    model={menuItems}
                    start={menuStartTemplate}
                    end={menuEndTemplate}
                />
            </div>

            <AuthVerify logout={logout}/>
        </div>
    );
}

export default withRouter(Navbar);