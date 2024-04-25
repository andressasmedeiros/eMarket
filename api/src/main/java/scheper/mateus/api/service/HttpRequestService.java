package scheper.mateus.api.service;

import org.apache.commons.lang3.StringUtils;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.stereotype.Service;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;
import scheper.mateus.api.entity.User;
import scheper.mateus.api.exception.BusinessException;
import scheper.mateus.api.repository.AuthRepository;

import java.time.Instant;
import java.util.Locale;

@Service
public class HttpRequestService {

    private final JwtDecoder jwtDecoder;

    private final AuthRepository authRepository;

    public HttpRequestService(JwtDecoder jwtDecoder, AuthRepository authRepository) {
        this.jwtDecoder = jwtDecoder;
        this.authRepository = authRepository;
    }

    public String getEmailFromJwt() {
        Jwt jwt = getJwtFromRequest();
        return jwt.getSubject();
    }

    public User getUserFromJwt() {
        String email = getEmailFromJwt();
        if (StringUtils.isBlank(email)) {
            throw new BusinessException("user.invalid");
        }

        User user = getUserByEmail(email);
        if (user == null) {
            throw new BusinessException("user.invalid");
        }

        return user;
    }

    public Locale getLocaleFromRequest() {
        HttpServletRequest request = getHttpServletRequest();
        if (request == null) {
            throw new BusinessException("request.notFound");
        }
        String localeHeader = request.getHeader("Locale");
        if (StringUtils.isBlank(localeHeader)) {
            return Locale.US;
        }

        Locale locale = Locale.forLanguageTag(localeHeader);

        return locale != null ? locale : Locale.US;
    }

    private User getUserByEmail(String email) {
        if (StringUtils.isBlank(email)) {
            return null;
        }

        return authRepository.findByEmail(email).orElse(null);
    }

    private HttpServletRequest getHttpServletRequest() {
        ServletRequestAttributes attributes = (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();
        return attributes != null ? attributes.getRequest() : null;
    }

    public Jwt getJwtFromRequest() {
        HttpServletRequest httpServletRequest = getHttpServletRequest();
        if (httpServletRequest == null) {
            throw new BusinessException("request.notFound");
        }

        String authorization = httpServletRequest.getHeader("Authorization");
        if (StringUtils.isBlank(authorization)) {
            throw new BusinessException("authorization.notFound");
        }

        String token = authorization.replace("Bearer ", "");
        if (StringUtils.isBlank(token)) {
            throw new BusinessException("authorization.notFound");
        }

        Jwt jwt = jwtDecoder.decode(token);
        Instant jwtExpiration = jwt.getExpiresAt();

        if (jwtExpiration == null || jwtExpiration.isBefore(Instant.now())) {
            throw new BusinessException("token.expired");
        }

        return jwt;
    }
}
