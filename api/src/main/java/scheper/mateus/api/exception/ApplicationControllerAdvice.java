package scheper.mateus.api.exception;

import com.fasterxml.jackson.databind.exc.InvalidDefinitionException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.BindException;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import scheper.mateus.api.service.MessageService;

import java.util.List;

@RestControllerAdvice
public class ApplicationControllerAdvice {

    private final MessageService messageService;

    private final Logger logger = LoggerFactory.getLogger(ApplicationControllerAdvice.class);

    public ApplicationControllerAdvice(MessageService messageService) {
        this.messageService = messageService;
    }

    @ExceptionHandler(BusinessException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ApiErrors handleException(BusinessException e) {
        String message = e.getMessage();
        if (message.startsWith("{") && message.endsWith("}")) {
            message = message.replace("{", "").replace("}", "");
        }

        message = messageService.translate(message, e.getParameters());
        logger.error(message);
        return new ApiErrors(message);
    }

    @ExceptionHandler(BindException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ApiErrors handleException(BindException e) {
        logger.error(e.getMessage());

        return new ApiErrors(e.getAllErrors()
                .stream()
                .map(err -> messageService.translate(err.getDefaultMessage()))
                .toList());
    }

    @ExceptionHandler(HttpRequestMethodNotSupportedException.class)
    @ResponseStatus(HttpStatus.METHOD_NOT_ALLOWED)
    public ApiErrors handleException(HttpRequestMethodNotSupportedException e) {
        String message = String.format("Method %s not allowed.", e.getMethod());
        logger.error(message);
        return new ApiErrors(message);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ApiErrors handleException(MethodArgumentNotValidException e) {
        logger.error(e.getMessage());

        List<String> errosEmString = e.getAllErrors()
                .stream()
                .map(err -> messageService.translate(err.getDefaultMessage()))
                .toList();
        return new ApiErrors(errosEmString);
    }

    @ExceptionHandler({
            HttpMessageNotReadableException.class,
            InvalidDefinitionException.class
    })
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ApiErrors handleException(Exception e) {
        logger.error(e.getMessage());

        return new ApiErrors(messageService.translate("data.invalid"));
    }

    @ExceptionHandler(RuntimeException.class)
    @ResponseStatus(HttpStatus.INTERNAL_SERVER_ERROR)
    public ApiErrors handleException(RuntimeException e) {
        logger.error(e.getMessage());
        return new ApiErrors(messageService.translate("internal.error"));
    }
}
