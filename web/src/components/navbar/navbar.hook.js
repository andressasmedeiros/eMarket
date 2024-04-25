import {useRef, useState} from "react";
import AuthService from "../../services/auth.service";
import UserService from "../../services/user.service";
import EventBus from "../../common/event-bus";
import logo from "../../logo.svg";
import {useTranslation} from "react-i18next";
import {Avatar} from "primereact/avatar";
import {TieredMenu} from "primereact/tieredmenu";
import TimeAgo from "javascript-time-ago";
import pt from 'javascript-time-ago/locale/pt'
import en from 'javascript-time-ago/locale/en'

const useNavbarHook = (props) => {
    const {t, i18n} = useTranslation();
    const [menuItems, setMenuItems] = useState([]);
    const [username, setUsername] = useState("");
    const avatarMenu = useRef(null);

    TimeAgo.addLocale(pt);
    TimeAgo.addLocale(en);

    let timeAgo = new TimeAgo(i18n.language);

    const changeLanguage = (locale) => {
        UserService.updateLocale(locale);
        i18n.changeLanguage(locale);
        timeAgo = new TimeAgo(locale);
        populateMenu();
    }

    const avatarMenuItems = [
        {
            template: () => {
                return (
                    <span className="font-bold w-100 flex justify-content-center">{username}</span>
                );
            }
        },
        {separator: true},
        UserService.getLanguageMenu(changeLanguage),
        {separator: true},
        {
            label: t('logout'),
            icon: 'pi pi-fw pi-power-off',
            command: () => {
                EventBus.dispatch("logout");
            }
        }
    ];

    function redirect(url) {
        props.router.navigate(url);
        window.location.reload();
    }

    const logout = () => {
        AuthService.logout();
        redirect("/login");
    }

    const menuStartTemplate = () => {
        return <a href="/">
            <img src={logo} alt="logo" height="40"/>
        </a>;
    };

    const menuEndTemplate = () => {
        return <div className="mr-10 flex justify-content-end">
            <Avatar icon="pi pi-user"
                    size="large"
                    shape="circle"
                    onClick={(event) => avatarMenu.current.toggle(event)}
                    aria-controls="popupAvatarMenu"
                    aria-haspopup/>
            <TieredMenu id="popupAvatarMenu"
                        model={avatarMenuItems}
                        popup
                        ref={avatarMenu}/>
        </div>
    };

    const populateUsername = () => {
        setUsername(AuthService.getUsername());
    }

    const populateMenu = () => {
        UserService.getMenu().then(
            response => {
                setMenuItems(response.data);
            },
            error => {
                if (error.response && error.response.status === 401) {
                    EventBus.dispatch("logout");
                }
            }
        );
    }

    return {
        menuItems,
        logout,
        populateUsername,
        populateMenu,
        menuStartTemplate,
        menuEndTemplate
    }
}

export default useNavbarHook;