import {useEffect} from "react";
import {withRouter} from "./with-router";
import StringUtils from "../utils/string.utils";

const AuthVerify = (props) => {
    let location = props.router.location;

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (user) {
            const decodedJwt = StringUtils.parseJwt(user.accessToken);

            if (decodedJwt.exp * 1000 < Date.now()) {
                props.logout();
            }
        }
    }, [location, props]);

    return <div></div>;
};

export default withRouter(AuthVerify);