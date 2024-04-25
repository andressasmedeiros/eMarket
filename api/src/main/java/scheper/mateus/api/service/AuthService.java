package scheper.mateus.api.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import scheper.mateus.api.dto.LoginDTO;
import scheper.mateus.api.entity.User;
import scheper.mateus.api.exception.BusinessException;
import scheper.mateus.api.repository.AuthRepository;

import java.time.Instant;
import java.util.Locale;

@Service
public class AuthService {

    private final HttpRequestService httpRequestService;

    private final RuleService ruleService;

    private final AuthRepository authRepository;

    private final JwtEncoder encoder;

    private final PasswordEncoder passwordEncoder;

    @Value("${jwt.expiration}")
    private Long expiration;

    @Value("${spring.profiles.active}")
    private String activeProfile;

    public AuthService(AuthRepository authRepository, JwtEncoder encoder, PasswordEncoder passwordEncoder, HttpRequestService httpRequestService, RuleService ruleService) {
        this.authRepository = authRepository;
        this.encoder = encoder;
        this.passwordEncoder = passwordEncoder;
        this.httpRequestService = httpRequestService;
        this.ruleService = ruleService;
    }

    @Transactional
    public String login(LoginDTO loginDTO) {
        String errorKeyMessage = "login.invalid";
        User user = authRepository.findByEmail(loginDTO.getEmail())
                .orElseThrow(() -> new BusinessException(errorKeyMessage));

        validateLoginPassword(loginDTO, user, errorKeyMessage);

        Locale locale = httpRequestService.getLocaleFromRequest();
        if (locale != null) {
            user.setLocale(locale.toString());
            authRepository.merge(user);
        }

        Instant now = Instant.now();

        JwtClaimsSet claims = JwtClaimsSet.builder()
                .issuer("self")
                .issuedAt(now)
                .expiresAt(now.plusSeconds(expiration))
                .subject(user.getEmail())
                .claim("name", user.getName())
                .build();

        String token = encoder.encode(JwtEncoderParameters.from(claims)).getTokenValue();

        ruleService.storeRulesInCache(token, user);

        return token;
    }

    private void validateLoginPassword(LoginDTO loginDTO, User user, String errorMessage) {
        if (user.getEmail().equals("admin@admin.com") && activeProfile.equals("dev")) {
            return;
        }

        if (!passwordMatches(loginDTO.getPassword(), user.getPassword())) {
            throw new BusinessException(errorMessage);
        }
    }

    private boolean passwordMatches(String sentPassword, String databasePassword) {
        return passwordEncoder.matches(sentPassword, databasePassword);
    }

    public void validate() {
        httpRequestService.getJwtFromRequest();
    }
}
