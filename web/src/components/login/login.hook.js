import AuthService from "../../services/auth.service";
import StringUtils from "../../utils/string.utils";
import {useRef, useState} from "react";
import {useFormik} from "formik";
import {useTranslation} from "react-i18next";
import i18n from "../../i18n";
import UserService from "../../services/user.service";
import FormikUtils from "../../utils/formik.utils";

const useLoginHook = (props) => {
    const {t} = useTranslation();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const languageMenu = useRef(null);
    const languageMenuItems = [UserService.getLanguageMenu(i18n.changeLanguage)];

    const formik = useFormik({
        initialValues: {
            email: "",
            password: ""
        },
        enableReinitialize: true,
        validate: () => {
            const errors = {};

            if (StringUtils.isBlank(formik.values.email)) {
                errors.email = t('email.required');
            } else if (!StringUtils.isEmail(formik.values.email)) {
                errors.email = t('email.invalid');
            }

            if (StringUtils.isBlank(formik.values.password)) {
                errors.password = t('password.required');
            }

            return errors;
        },
        onSubmit: () => {
            setLoading(true);
            setMessage("");

            AuthService.login(formik.values.email, formik.values.password).then(
                () => {
                    redirect("/");
                },
                async error => {
                    setLoading(false);
                    setMessage(await StringUtils.toMessage(error));
                }
            );
        }
    });

    const validateUserAlreadyLoggedIn = () => {
        if (AuthService.getCurrentUser()) {
            AuthService.validateToken().then(
                () => redirect("/"),
                () => AuthService.logout());
        }
    }

    const isFieldInvalid = (name) => {
        return FormikUtils.isFieldInvalid(formik, name);
    }

    const getFormErrorMessage = (name) => {
        return FormikUtils.getFormErrorMessage(formik, name);
    };

    const redirect = (path) => {
        props.router.navigate(path);
        window.location.reload();
    }

    return {
        formik,
        loading,
        message,
        validateUserAlreadyLoggedIn,
        isFieldInvalid,
        getFormErrorMessage,
        t,
        languageMenu,
        languageMenuItems
    }
}

export default useLoginHook;