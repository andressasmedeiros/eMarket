package scheper.mateus.api.service;

import org.apache.commons.lang3.StringUtils;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Service;
import org.springframework.web.context.annotation.ApplicationScope;
import scheper.mateus.api.dto.RoleDTO;
import scheper.mateus.api.entity.Rule;
import scheper.mateus.api.entity.User;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@ApplicationScope
public class RuleService {

    private final HttpRequestService httpRequestService;

    private final Map<String, List<RoleDTO>> rolesCache = new HashMap<>();

    private final Map<String, String> pagePermissionsCache = Map.of(
            "example", Rule.CAN_DO_SOMETHING
    );

    public RuleService(HttpRequestService httpRequestService) {
        this.httpRequestService = httpRequestService;
    }

    public boolean hasRule(String rule) {
        if (StringUtils.isBlank(rule)) {
            return false;
        }

        Jwt jwt = httpRequestService.getJwtFromRequest();
        if (jwt == null) {
            return false;
        }

        return rolesCache
                .getOrDefault(jwt.getTokenValue(), List.of())
                .stream()
                .flatMap(role -> role.getRules().stream())
                .anyMatch(ruleDTO -> ruleDTO.getName().equals(rule));
    }

    public void storeRulesInCache(String token, User user) {
        rolesCache.put(token, user
                .getRoles()
                .stream()
                .map(RoleDTO::new)
                .toList());
    }

    public boolean hasPermissionForPage(String page) {
        String rule = pagePermissionsCache.getOrDefault(page, "");
        return hasRule(rule);
    }
}
