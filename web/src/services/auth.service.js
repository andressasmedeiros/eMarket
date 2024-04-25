import axios from "axios";
import StringUtils from "../utils/string.utils";
import authHeader from "./auth.header";
import i18n from "i18next";

const API_URL = process.env.REACT_APP_API_URL + "/auth";

class AuthService {

    login(email, password) {
        return axios
            .post(API_URL + "/login", {
                    email,
                    password
                },
                {
                    headers: {
                        'Locale': i18n.language
                    }
                })
            .then(response => {
                if (response.data) {
                    let token = response.data;
                    const userData = StringUtils.parseJwt(token);
                    const user = {
                        name: userData.name,
                        email: userData.sub,
                        groups: userData.groups,
                        roles: userData.roles,
                        systems: userData.systems,
                        accessToken: token
                    }
                    localStorage.setItem("user", JSON.stringify(user));
                }

                return response.data;
            });
    }

    logout() {
        localStorage.removeItem("user");
    }

    getCurrentUser() {
        return JSON.parse(localStorage.getItem("user"));
    }

    validateToken() {
        return axios.get(API_URL + "/validate", {headers: authHeader()});
    }

    getUsername() {
        const user = this.getCurrentUser();
        return user?.name;
    }
}

export default new AuthService(); // eslint-disable-line