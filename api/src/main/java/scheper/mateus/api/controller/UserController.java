package scheper.mateus.api.controller;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import scheper.mateus.api.dto.MenuDTO;
import scheper.mateus.api.service.UserService;

import java.util.List;

@RestController
@RequestMapping("/user")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PutMapping(value = "/locale", consumes = "text/plain")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void updateLocale(@RequestBody String locale) {
        userService.updateLocale(locale);
    }

    @GetMapping(value = "/menu", produces = "application/json")
    @ResponseStatus(HttpStatus.OK)
    public List<MenuDTO> getMenu() {
        return userService.getMenu();
    }

    @GetMapping(value = "/permission", produces = "application/json")
    @ResponseStatus(HttpStatus.OK)
    public boolean hasPermission(@RequestParam(value = "page") String page) {
        return userService.hasPermission(page);
    }

}
