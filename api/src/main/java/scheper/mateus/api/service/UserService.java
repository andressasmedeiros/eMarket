package scheper.mateus.api.service;

import org.apache.commons.lang3.StringUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import scheper.mateus.api.dto.MenuDTO;
import scheper.mateus.api.entity.User;
import scheper.mateus.api.repository.UserRepository;

import java.util.ArrayList;
import java.util.List;

@Service
public class UserService {

    private final HttpRequestService httpRequestService;

    private final UserRepository userRepository;

    private final MessageService messageService;

    private final RuleService ruleService;

    public UserService(HttpRequestService httpRequestService, UserRepository userRepository, MessageService messageService, RuleService ruleService) {
        this.httpRequestService = httpRequestService;
        this.userRepository = userRepository;
        this.messageService = messageService;
        this.ruleService = ruleService;
    }

    @Transactional
    public void updateLocale(String locale) {
        User user = httpRequestService.getUserFromJwt();
        user.setLocale(locale);
        userRepository.merge(user);
    }

    public List<MenuDTO> getMenu() {
        User user = httpRequestService.getUserFromJwt();
        List<MenuDTO> menus = new ArrayList<>();
        // TODO
        return menus;
    }

    private String translate(String key) {
        return messageService.translate(key);
    }

    public boolean hasPermission(String page) {
        if (StringUtils.isBlank(page)) {
            return false;
        }
        return ruleService.hasPermissionForPage(page);
    }
}
