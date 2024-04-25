import React, {useEffect} from "react";
import {InputText} from "primereact/inputtext";
import {Button} from "primereact/button";
import {withRouter} from "../../common/with-router";
import useLoginHook from "./login.hook";
import {classNames} from "primereact/utils";
import logo from "../../logo.svg";
import {Menu} from "primereact/menu";
import "./login.css";

function Login(props) {
    const {
        formik,
        loading,
        message,
        validateUserAlreadyLoggedIn,
        isFieldInvalid,
        getFormErrorMessage,
        t,
        languageMenu,
        languageMenuItems
    } = useLoginHook(props);

    useEffect(() => {
        validateUserAlreadyLoggedIn();
    });

    return (
        <div className="flex-center h-70vh">
            <div className="login-language-menu">
                <Button icon="pi pi-globe"
                        size="large"
                        shape="circle"
                        title={t('language')}
                        onClick={(event) => languageMenu.current.toggle(event)}
                        aria-controls="languageMenu"
                        aria-haspopup/>
                <Menu model={languageMenuItems}
                      popup
                      ref={languageMenu} id="languageMenu"/>
            </div>

            <form onSubmit={formik.handleSubmit} className="w-100">
                <div className="grid col-12 sm:col-12 md:col-4 lg:col-4 xl:col-4 m-auto text-center">
                    <div className="col-12">
                        <img src={logo} alt="logo" height="200"/>
                    </div>

                    <div className="field col-12">
                        <span className="p-float-label text-right">
                            <InputText id="email"
                                       type="text"
                                       className={"w-100 " + classNames({'p-invalid': isFieldInvalid('email')})}
                                       maxLength={100}
                                       value={formik.values.email}
                                       onChange={formik.handleChange}/>
                            <label htmlFor="email"
                                   className={classNames({'p-error': isFieldInvalid('email')})}>{t('email')}</label>
                        </span>

                        {getFormErrorMessage('email')}
                    </div>

                    <div className="field col-12">
                        <span className="p-float-label text-right">
                            <InputText id="password"
                                       type="password"
                                       className={"w-100 " + classNames({'p-invalid': isFieldInvalid('password')})}
                                       maxLength={100}
                                       value={formik.values.password}
                                       onChange={formik.handleChange}/>
                            <label htmlFor="password"
                                   className={classNames({'p-error': isFieldInvalid('password')})}>{t('password')}</label>
                        </span>

                        {getFormErrorMessage('password')}
                    </div>

                    <div className="col-12">
                        <Button id="loginButton"
                                className="w-100"
                                type={"submit"}
                                label={t('login')}
                                loading={loading}
                                loadingIcon="pi pi-spin pi-sun"/>
                    </div>

                    {(message) && (
                        <div className="col-12 red">
                            {message}
                        </div>
                    )}
                </div>
            </form>
        </div>
    )
}

export default withRouter(Login);