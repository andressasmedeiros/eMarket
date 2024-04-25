import i18n from "i18next";

export default function authHeader() {
    const user = JSON.parse(localStorage.getItem("user"));
    const locale = i18n.language;

    let headers = {
        'Locale': locale
    }

    if (user?.accessToken) {
        headers['Authorization'] = 'Bearer ' + user.accessToken;
    }

    return headers;
}