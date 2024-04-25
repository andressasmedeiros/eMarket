package scheper.mateus.api.exception;

import lombok.Getter;

import java.util.Arrays;

@Getter
public class BusinessException extends RuntimeException {

    private final String[] parameters;

    public BusinessException(String message, Object... parameters) {
        super(message);
        this.parameters = Arrays.stream(parameters)
                .map(Object::toString)
                .toArray(String[]::new);
    }
}
