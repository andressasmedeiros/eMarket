package scheper.mateus.api.service;

import org.springframework.context.MessageSource;
import org.springframework.context.NoSuchMessageException;
import org.springframework.stereotype.Service;

import java.util.Locale;

@Service
public class MessageService {

    private final MessageSource messageSource;

    private final HttpRequestService httpRequestService;

    public MessageService(MessageSource messageSource, HttpRequestService httpRequestService) {
        this.messageSource = messageSource;
        this.httpRequestService = httpRequestService;
    }

    public String translate(String property, Object... parameters) {
        Locale locale = httpRequestService.getLocaleFromRequest();

        try {
            return messageSource.getMessage(property, parameters, locale);
        } catch (NoSuchMessageException e) {
            return property;
        }
    }
}
