import axios from "axios";
import authHeader from "./auth.header";
import pt_BR_flag from "../resources/img/icons/pt_BR.png";
import en_flag from "../resources/img/icons/en.png";
import {t} from "i18next";

const API_URL = process.env.REACT_APP_API_URL + "/user";

class UserService {

    getMenu() {
        return axios.get(API_URL + "/menu", {headers: authHeader()});
    }

    updateLocale(locale) {
        return axios.put(API_URL + "/locale", locale, {
            headers: {
                ...authHeader(),
                "Content-Type": "text/plain"
            }
        });
    }

    getLanguageMenu(onLanguageChange) {
        return {
            label: t('language'),
            icon: 'pi pi-globe',
            items: [
                {
                    label: 'Português Brasileiro',
                    icon: <img src={pt_BR_flag} alt="pt-BR" height="24"/>,
                    command: () => onLanguageChange('pt-BR')
                },
                {
                    label: 'English',
                    icon: <img src={en_flag} alt="en" height="24"/>,
                    command: () => onLanguageChange('en')
                }
            ]
        }
    }
}

export default new UserService(); // eslint-disable-line